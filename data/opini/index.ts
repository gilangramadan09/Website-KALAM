import type { KategoriInfo, OpiniMeta } from "@/lib/types";

// =====================================================================
// DATA OPINI
// Cara menambah artikel:
//   1. Buat file .md baru di folder data/opini/ (isi artikel, format Markdown).
//   2. Tambahkan satu entri baru di daftarOpini di bawah.
// Format tanggal: YYYY-MM-DD. Slug: huruf kecil, tanpa spasi (pakai tanda -).
// 3 artikel di bawah hanyalah CONTOH.
// =====================================================================

export const pembukaOpini =
  "Ruang gagasan alternatif LDK KALAM UPI atas berbagai persoalan yang terjadi akibat hegemoni Kapitalisme.";

export const kategoriOpini: KategoriInfo[] = [
  {
    nama: "Keislaman",
    deskripsi: "Menyebarkan opini di tengah-tengah masyarakat UPI atau mahasiswa.",
  },
  {
    nama: "Pendidikan",
    deskripsi: "Gagasan mengenai Pendidikan Islam sebagai solusi atas berbagai masalah pendidikan.",
  },
  {
    nama: "Pergaulan",
    deskripsi:
      "Pandangan anggota tentang pergaulan sehat sesuai syariat Islam dan membangun ukhuwah yang kuat.",
  },
  {
    nama: "Politik",
    deskripsi: "Pandangan anggota atas isu-isu politik dari perspektif Islam.",
  },
];

export const daftarOpini: OpiniMeta[] = [
  {
    slug: "contoh-opini-keislaman",
    judul: "[CONTOH] Judul Opini Keislaman: Ganti dengan Tulisan Asli",
    penulis: "Nama Penulis (Contoh)",
    tanggal: "2026-11-15",
    ringkasan:
      "Ini ringkasan contoh sebanyak satu sampai dua kalimat. Ganti dengan ringkasan tulisan asli.",
    kategori: "Keislaman",
    berkas: "artikel-contoh-1.md",
  },
  {
    slug: "contoh-opini-pendidikan",
    judul: "[CONTOH] Judul Opini Pendidikan: Ganti dengan Tulisan Asli",
    penulis: "Nama Penulis (Contoh)",
    tanggal: "2026-11-08",
    ringkasan:
      "Ini ringkasan contoh sebanyak satu sampai dua kalimat. Ganti dengan ringkasan tulisan asli.",
    kategori: "Pendidikan",
    berkas: "artikel-contoh-2.md",
  },
  {
    slug: "contoh-opini-politik",
    judul: "[CONTOH] Judul Opini Politik: Ganti dengan Tulisan Asli",
    penulis: "Nama Penulis (Contoh)",
    tanggal: "2026-11-01",
    ringkasan:
      "Ini ringkasan contoh sebanyak satu sampai dua kalimat. Ganti dengan ringkasan tulisan asli.",
    kategori: "Politik",
    berkas: "artikel-contoh-3.md",
  },
  {
    slug: "memperbaiki-negara-demi-keadilan",
    judul: "Memperbaiki Negara Demi Keadilan Haruslah Menggunakan Akal, Radikal (Mengakar), dan Totalitas",
    penulis: "Haazim Zubair",
    tanggal: "2026-12-06",
    ringkasan:
      "Indonesia sudah rusak dan tidak cukup diperbaiki sebagian saja — akar kerusakannya ada pada pemikiran manusia dan landasan pemikiran negara. Sebuah penelusuran akar, dari korupsi hingga pertarungan ideologi.",
    kategori: "Politik",
    berkas: "memperbaiki-negara-demi-keadilan.md",
    sampul: "/opini-sampul-memperbaiki-negara.svg",
  },
  {
    slug: "mengapa-suatu-peradaban-bisa-bangkit",
    judul: "Mengapa Suatu Peradaban Bisa Bangkit dan yang Lainnya Perlahan Hancur?",
    penulis: "Prof. Dr. Eka Cahya Prima, M.T",
    tanggal: "2026-12-06",
    ringkasan:
      "Hakikat kebangkitan manusia bergantung pada pemikirannya mengenai hidup, alam semesta, dan eksistensi manusia. Sebuah perbandingan tiga pandangan hidup — Kapitalisme-Sekularisme, Komunisme-Sosialisme, dan Islam-Tauhid — tentang mana yang mampu membawa kebangkitan yang nyata.",
    kategori: "Keislaman",
    sampul: "/opini-sampul-mengapa-peradaban-foto.svg",
    berkas: "mengapa-suatu-peradaban-bisa-bangkit.md",
  },
];
