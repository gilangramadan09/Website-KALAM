import type { KategoriInfo, OpiniMeta } from "@/lib/types";

// =====================================================================
// DATA OPINI
// Cara menambah artikel:
//   1. Buat file .md baru di folder data/opini/ (isi artikel, format Markdown).
//   2. Tambahkan satu entri baru di daftarOpini di bawah.
// Format tanggal: YYYY-MM-DD. Slug: huruf kecil, tanpa spasi (pakai tanda -).
// Tiga artikel pertama adalah tulisan redaksi.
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
    slug: "islam-bukan-kegiatan-tambahan",
    judul: "Islam Bukan Kegiatan Tambahan di Sela Kuliah",
    penulis: "Redaksi KALAM",
    tanggal: "2026-11-15",
    ringkasan:
      "Kita rajin ibadah, tetapi ketika mengambil keputusan soal uang, pergaulan, dan masa depan, timbangannya sering berubah. Islam seharusnya ikut masuk ke ruang keputusan, bukan berhenti di masjid.",
    kategori: "Keislaman",
    berkas: "artikel-contoh-1.md",
  },
  {
    slug: "nilai-bagus-belum-tentu-paham",
    judul: "Nilai Bagus Belum Tentu Paham",
    penulis: "Redaksi KALAM",
    tanggal: "2026-11-08",
    ringkasan:
      "IPK penting, tetapi pendidikan yang hanya mengejar nilai menghasilkan lulusan yang pandai menjawab soal dan gagap menjawab persoalan hidup. Ilmu seharusnya mengubah cara berpikir dan bersikap.",
    kategori: "Pendidikan",
    berkas: "artikel-contoh-2.md",
  },
  {
    slug: "mengganti-orang-tidak-cukup",
    judul: "Mengganti Orang Saja Tidak Cukup",
    penulis: "Redaksi KALAM",
    tanggal: "2026-11-01",
    ringkasan:
      "Kemarahan mahasiswa wajar, tetapi mengganti orang tanpa mengubah aturan hanya mengulang sejarah. Politik perlu dibaca sampai ke akar sistemnya.",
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
