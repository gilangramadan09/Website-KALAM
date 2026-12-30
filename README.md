# Website LDK KALAM UPI

Website publik statis untuk LDK KALAM UPI (Lembaga Dakwah Kampus Kajian Islam Mahasiswa, Universitas Pendidikan Indonesia).
Dibangun dengan Next.js (App Router) + TypeScript + Tailwind CSS. Tanpa login, tanpa database, tanpa backend.

## Menjalankan secara lokal (5 langkah)

1. Pasang **Node.js 18.18 atau lebih baru** (disarankan versi LTS).
2. Buka terminal di folder proyek ini: `cd ldk-kalam-upi`
3. Pasang dependensi: `npm install`
4. Jalankan: `npm run dev`
5. Buka <http://localhost:3000> di browser.

Untuk mengecek hasil produksi: `npm run build` lalu `npm start`.

## Struktur folder

```
data/                  <- SEMUA konten yang sering berubah (edit di sini)
  site.ts              nama, alamat, medsos, LINK GOOGLE FORM
  beranda.ts           sekilas profil, kegiatan utama
  tentang.ts           sejarah, tujuan, program kerja besar, kegiatan rutinan
  visi-misi.ts         visi-misi jangka panjang (AD/ART) dan tahun ini
  struktur.ts          nama pengurus dan keterangan struktur organisasi
  buku.ts              katalog buku dan statusnya
  opini/index.ts       daftar artikel (judul, penulis, tanggal, kategori)
  opini/*.md           isi artikel (Markdown)
public/                favicon dan gambar placeholder (ganti dengan foto asli)
src/app/               halaman (/, /tentang, /visi-misi, /opini, /profil, /peminjaman)
src/components/        komponen UI ringan buatan sendiri
src/lib/               tipe data dan fungsi bantu
```

## Cara mengedit konten

| Yang ingin diubah | File |
| --- | --- |
| Link Google Form peminjaman | `data/site.ts` (`formPeminjamanUrl`) |
| Alamat dan media sosial | `data/site.ts` |
| Tambah/ganti artikel opini | buat file `.md` di `data/opini/`, lalu tambah entri di `data/opini/index.ts` |
| Daftar buku dan statusnya | `data/buku.ts` |
| Angka ringkas beranda | `data/beranda.ts` (`sekilasProfil.angka`) |
| Visi-misi tahun baru | `data/visi-misi.ts` (`visiMisiTahunIni`) |
| Nama pengurus | `data/struktur.ts` |
| Foto/ilustrasi | ganti file di `public/placeholder/` (atau tambah gambar baru) |

Konten bertanda `[CONTOH]` hanyalah placeholder dan perlu diganti.

## Deploy ke Vercel

1. Push proyek ini ke repositori GitHub.
2. Di vercel.com, pilih **Add New > Project**, lalu impor repositori tersebut.
3. Klik **Deploy**. Tidak perlu konfigurasi tambahan atau environment variable.

Setiap `git push` berikutnya akan memperbarui situs secara otomatis.

## Database admin dan dashboard opini

Opini dan katalog buku baru dikelola admin dari halaman `/admin`
(panduan, daftar opini, daftar buku, formulir tambah/ubah dengan
unggah sampul), tanpa mengubah GitHub. Dua opini lama dari
`data/opini/` dan katalog lama 260 buku dari `data/buku.ts` tetap
tampil dan bergabung dengan data database di halaman publik
`/opini` dan `/inventaris`.

Menyiapkan databasenya (satu kali, proyek Supabase khusus website):

1. Buat proyek di supabase.com (paket gratis cukup).
2. Di **SQL Editor**, jalankan seluruh isi `supabase/setup.sql`.
   File itu membuat tabel `profiles`, `opini`, dan `buku`, Row Level
   Security (publik hanya membaca opini terbit dan seluruh katalog
   buku, admin mengelola semua), dan bucket gambar publik
   `opini-gambar` serta `buku-gambar` (unggah hanya admin).
3. Isi environment variable dari **Project Settings > API**:
   `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (lihat `.env.example`), di `.env.local` dan di Vercel.
4. Daftar lewat `/daftar`, lalu jadikan admin pertama di SQL Editor:

   ```sql
   update public.profiles set role = 'admin'
   where email = 'email-admin@upi.edu';
   ```

   Akun baru berikutnya berstatus `menunggu` sampai disetujui dengan
   perintah yang sama.
5. Masuk lewat `/login`; dashboard terbuka di `/admin`.

Tanpa environment variable, website tetap berjalan seperti sebelumnya
dengan opini dari berkas saja.
