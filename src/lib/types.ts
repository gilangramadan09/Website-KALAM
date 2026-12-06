// Tipe data untuk seluruh konten di folder /data.
// Pengurus biasanya TIDAK perlu mengedit file ini.

export type KategoriOpini = "Keislaman" | "Pendidikan" | "Pergaulan" | "Politik";

export interface KategoriInfo {
  nama: KategoriOpini;
  deskripsi: string;
}

export interface OpiniMeta {
  slug: string; // dipakai di URL: /opini/<slug>
  judul: string;
  penulis: string;
  tanggal: string; // format YYYY-MM-DD
  ringkasan: string; // 1-2 kalimat
  kategori: KategoriOpini;
  berkas: string; // nama file Markdown di data/opini/
  sampul?: string; // gambar sampul kartu (opsional; tanpa sampul memakai blok pola)
}

export type StatusBuku = "Tersedia" | "Dipinjam";

export interface Buku {
  id: string;
  judul: string;
  penulis: string;
  kategori: string;
  status: StatusBuku;
  cover?: string; // URL cover eksternal (Open Library / Google Books); kosong = tanpa cover
}

export interface Kegiatan {
  nama: string;
  deskripsi: string;
  foto?: string; // path foto di /public, contoh: "/foto-program/ngopi-kalam.svg"
  fotoPosisi?: string; // posisi crop foto, contoh: "center 35%"
}

export interface ProgramBesar {
  singkatan: string;
  nama: string;
  deskripsi: string;
  foto?: string; // path foto di /public
  fotoPosisi?: string;
}

export interface MenuNav {
  label: string;
  href: string;
}

export interface TautanSosial {
  nama: string;
  url: string;
}

export interface Agenda {
  id: string;
  judul: string;
  tanggal: string; // format YYYY-MM-DD
  waktu: string;
  tempat: string;
}

export interface Pengumuman {
  id: string;
  judul: string;
  isi: string;
  tanggal: string; // format YYYY-MM-DD
}

export interface NodeJabatan {
  jabatan: string;
  nama?: string;
  periode?: string;
}

// Satu departemen: label tampil di bagan, kepala = nama ketua departemen (boleh kosong).
export interface Departemen {
  singkatan: string;
  label: string;
  kepala?: string;
}

export interface Butir {
  rujukan?: string; // contoh: "Pasal 7"
  butir: string[];
}

export interface BlokVisiMisi {
  id: string;
  label: string;
  judul: string;
  keterangan: string;
  visi: Butir;
  misi: Butir;
}

export interface Sejarah {
  tanggal: string;
  judul: string;
  isi: string;
}
