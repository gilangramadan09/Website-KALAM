-- =====================================================================
-- SETUP DATABASE ADMIN WEBSITE LDK KALAM UPI
-- Jalankan SELURUH isi file ini satu kali di Supabase Dashboard:
--   SQL Editor -> New query -> tempel -> Run
-- Aman dijalankan ulang (idempotent): tabel/kebijakan yang sudah ada
-- tidak akan digandakan.
--
-- Sesudah itu, jadikan admin pertama:
--   1. Daftar lewat halaman /daftar di website (akun berstatus "menunggu").
--   2. Di SQL Editor jalankan (ganti emailnya):
--        update public.profiles set role = 'admin'
--        where email = 'email-admin@upi.edu';
--   3. Masuk lewat /login, dashboard admin terbuka di /admin.
-- Admin berikutnya disetujui dengan perintah update yang sama.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Tabel profil: satu baris per akun login.
-- role 'menunggu' = baru daftar, belum boleh apa-apa.
-- role 'admin'    = boleh mengelola opini dari dashboard.
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  nama text not null default '',
  role text not null default 'menunggu'
    check (role in ('admin', 'menunggu')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Tabel opini: isi artikel disimpan sebagai Markdown.
-- status 'draf'  = hanya terlihat admin di dashboard.
-- status 'terbit' = tampil di halaman publik /opini.
-- ---------------------------------------------------------------------
create table if not exists public.opini (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  penulis text not null,
  kategori text not null
    check (kategori in ('Keislaman', 'Pendidikan', 'Pergaulan', 'Politik')),
  ringkasan text not null default '',
  isi text not null default '',
  sampul_url text,
  status text not null default 'draf'
    check (status in ('draf', 'terbit')),
  tanggal date not null default current_date,
  dibuat_oleh uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists opini_status_tanggal_idx
  on public.opini (status, tanggal desc);

-- updated_at terisi otomatis setiap baris opini diubah.
create or replace function public.sentuh_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists opini_sentuh_updated_at on public.opini;
create trigger opini_sentuh_updated_at
  before update on public.opini
  for each row execute function public.sentuh_updated_at();

-- ---------------------------------------------------------------------
-- Pengecek admin. security definer supaya kebijakan RLS bisa membaca
-- tabel profiles tanpa berputar (rekursi).
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------
-- Akun baru otomatis dibuatkan profil berstatus 'menunggu'.
-- Nama diambil dari isian formulir pendaftaran.
-- ---------------------------------------------------------------------
create or replace function public.buat_profil_pengguna_baru()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, nama, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'nama', ''),
    'menunggu'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists saat_pengguna_baru_daftar on auth.users;
create trigger saat_pengguna_baru_daftar
  after insert on auth.users
  for each row execute function public.buat_profil_pengguna_baru();

-- Akun yang sudah terlanjur ada sebelum setup ini juga dibuatkan profil.
insert into public.profiles (id, email, nama, role)
select
  u.id,
  coalesce(u.email, ''),
  coalesce(u.raw_user_meta_data ->> 'nama', ''),
  'menunggu'
from auth.users u
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.opini enable row level security;

-- Profil: pemilik boleh membaca profilnya sendiri, admin boleh membaca
-- semua dan mengubah role (menyetujui admin baru).
drop policy if exists "profil dibaca pemilik atau admin" on public.profiles;
create policy "profil dibaca pemilik atau admin"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

drop policy if exists "profil diubah admin" on public.profiles;
create policy "profil diubah admin"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- Opini: publik (termasuk pengunjung tanpa login) hanya boleh membaca
-- yang sudah terbit. Admin boleh membaca semua dan tambah/ubah/hapus.
drop policy if exists "opini terbit dibaca publik" on public.opini;
create policy "opini terbit dibaca publik"
  on public.opini for select
  using (status = 'terbit' or public.is_admin());

drop policy if exists "opini ditambah admin" on public.opini;
create policy "opini ditambah admin"
  on public.opini for insert
  with check (public.is_admin());

drop policy if exists "opini diubah admin" on public.opini;
create policy "opini diubah admin"
  on public.opini for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "opini dihapus admin" on public.opini;
create policy "opini dihapus admin"
  on public.opini for delete
  using (public.is_admin());

-- ---------------------------------------------------------------------
-- Storage: bucket publik untuk gambar sampul opini.
-- Gambar boleh dilihat siapa saja (tampil di halaman publik),
-- tetapi unggah/ubah/hapus hanya admin.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'opini-gambar',
  'opini-gambar',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "gambar opini dilihat publik" on storage.objects;
create policy "gambar opini dilihat publik"
  on storage.objects for select
  using (bucket_id = 'opini-gambar');

drop policy if exists "gambar opini diunggah admin" on storage.objects;
create policy "gambar opini diunggah admin"
  on storage.objects for insert
  with check (bucket_id = 'opini-gambar' and public.is_admin());

drop policy if exists "gambar opini diubah admin" on storage.objects;
create policy "gambar opini diubah admin"
  on storage.objects for update
  using (bucket_id = 'opini-gambar' and public.is_admin())
  with check (bucket_id = 'opini-gambar' and public.is_admin());

drop policy if exists "gambar opini dihapus admin" on storage.objects;
create policy "gambar opini dihapus admin"
  on storage.objects for delete
  using (bucket_id = 'opini-gambar' and public.is_admin());

-- ---------------------------------------------------------------------
-- Tabel buku: katalog perpustakaan yang ditambah admin dari dashboard.
-- Buku baru langsung tampil di halaman publik /inventaris, bergabung
-- dengan katalog lama dari berkas data/buku.ts (260 buku).
-- status mengikuti katalog lama: 'Tersedia' atau 'Dipinjam'.
-- ---------------------------------------------------------------------
create table if not exists public.buku (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  penulis text not null default '',
  kategori text not null default 'Keislaman',
  penerbit text not null default '',
  tahun integer check (tahun is null or (tahun between 1000 and 2100)),
  jumlah_eksemplar integer not null default 1 check (jumlah_eksemplar >= 0),
  status text not null default 'Tersedia'
    check (status in ('Tersedia', 'Dipinjam')),
  sampul_url text,
  deskripsi text not null default '',
  dibuat_oleh uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists buku_kategori_idx on public.buku (kategori);

drop trigger if exists buku_sentuh_updated_at on public.buku;
create trigger buku_sentuh_updated_at
  before update on public.buku
  for each row execute function public.sentuh_updated_at();

alter table public.buku enable row level security;

-- Buku: publik boleh membaca seluruh katalog, admin mengelola semua.
drop policy if exists "buku dibaca publik" on public.buku;
create policy "buku dibaca publik"
  on public.buku for select
  using (true);

drop policy if exists "buku ditambah admin" on public.buku;
create policy "buku ditambah admin"
  on public.buku for insert
  with check (public.is_admin());

drop policy if exists "buku diubah admin" on public.buku;
create policy "buku diubah admin"
  on public.buku for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "buku dihapus admin" on public.buku;
create policy "buku dihapus admin"
  on public.buku for delete
  using (public.is_admin());

-- Storage: bucket publik untuk sampul buku, unggah hanya admin.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'buku-gambar',
  'buku-gambar',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "sampul buku dilihat publik" on storage.objects;
create policy "sampul buku dilihat publik"
  on storage.objects for select
  using (bucket_id = 'buku-gambar');

drop policy if exists "sampul buku diunggah admin" on storage.objects;
create policy "sampul buku diunggah admin"
  on storage.objects for insert
  with check (bucket_id = 'buku-gambar' and public.is_admin());

drop policy if exists "sampul buku diubah admin" on storage.objects;
create policy "sampul buku diubah admin"
  on storage.objects for update
  using (bucket_id = 'buku-gambar' and public.is_admin())
  with check (bucket_id = 'buku-gambar' and public.is_admin());

drop policy if exists "sampul buku dihapus admin" on storage.objects;
create policy "sampul buku dihapus admin"
  on storage.objects for delete
  using (bucket_id = 'buku-gambar' and public.is_admin());
