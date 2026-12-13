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
  cover?: string; // path cover (kartu judul) di /public, contoh: "/foto-program/cover-ngopi-kalam.svg"
}

export interface ProgramBesar {
  singkatan: string;
  nama: string;
  deskripsi: string;
  foto?: string; // path foto di /public
  fotoPosisi?: string;
  cover?: string; // path cover (kartu judul) di /public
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

// Detail panjang satu jabatan/departemen untuk jendela modal di bagan struktur.
// Isi mengikuti AD/ART dan Mekanisme Kerja Organisasi (lihat data/struktur-detail.ts).
export interface DetailJabatan {
  id: string;
  jabatan: string; // contoh: "Ketua Umum" atau "DKK"
  namaLengkap?: string; // untuk departemen, contoh: "Departemen Kajian dan Karya"
  pemegang: string | null; // null = belum diisi
  periode?: string;
  kelompok: string; // contoh: "Pengurus Inti" / "Divisi Ar-Rijal" / "Divisi An-Nisa"
  fungsi: string; // 1 paragraf
  tugas: string[]; // daftar bernomor
  wewenang?: string[]; // hanya Ketua Umum (AD Pasal 14)
  konteks?: string[]; // catatan tambahan dengan rujukan pasal
  bertanggungJawabKepada: string;
  dasar: string; // sumber, contoh: "Mekanisme Kerja Organisasi BAB II; AD Pasal 14"
}

// Detail satu program kerja untuk halaman detail /program/[slug].
// Field tujuan/waktu/rangkaian/penanggungJawab/tautan masih kosong (belum
// ada datanya) — halaman detail hanya menampilkan seksi yang datanya tersedia.
export interface DetailProgram {
  id: string; // slug, contoh: "ppi" atau "dirasah-islamiyyah"
  jenis: "besar" | "rutinan"; // Program Kerja Besar atau rutinan
  judul: string; // contoh: "PPI" atau "Dirasah Islamiyyah"
  namaLengkap?: string; // contoh: "Pameran Pendidikan Islam"
  deskripsi: string;
  foto?: string; // path foto di /public
  fotoPosisi?: string;
  cover?: string; // path cover (kartu judul) di /public
  tujuan?: string;
  waktu?: string; // waktu pelaksanaan
  rangkaian?: string[]; // rangkaian kegiatan
  penanggungJawab?: string; // departemen / penanggung jawab
  tautan?: { label: string; url: string }[]; // tautan terkait (mis. formulir, IG)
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
