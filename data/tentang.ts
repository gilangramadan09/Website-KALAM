import type { ProgramBesar, Sejarah } from "@/lib/types";

// =====================================================================
// DATA HALAMAN TENTANG
// Program Kerja Besar dan Kegiatan Rutinan juga dipakai di Beranda
// dan Profil, jadi cukup diedit di sini.
// =====================================================================

export const profilRingkas =
  "LDK KALAM UPI (Lembaga Dakwah Kampus Kajian Islam Mahasiswa) adalah organisasi dakwah kampus berbasis kajian Islam di Universitas Pendidikan Indonesia, Kampus Bumi Siliwangi. Berasaskan Islam, KALAM membina kader dan civitas akademik melalui kajian, kepenulisan, dan jaringan dakwah.";

export const sejarah: Sejarah[] = [
  {
    tanggal: "15 Juli 1998",
    judul: "Unit Pengkajian Islam",
    isi: "Berawal sebagai Unit Pengkajian Islam.",
  },
  {
    tanggal: "11 November 2000",
    judul: "KALAM UPI",
    isi: "Berubah nama menjadi KALAM UPI.",
  },
  {
    tanggal: "28 Desember 2024",
    judul: "LDK KALAM UPI",
    isi: "Menjadi LDK KALAM UPI.",
  },
];

export const kedudukan = {
  tempat: "Universitas Pendidikan Indonesia, Kampus Bumi Siliwangi",
  asas: "Islam",
};

export const tujuan = {
  rujukan: "AD/ART Pasal 9",
  butir: [
    "Menghasilkan kader ber-tsaqofah dan ber-syakhsiyah Islam.",
    "Menghasilkan produk kepenulisan kajian peradaban Islam atau karya kreatif berkualitas.",
    "Membina civitas akademik UPI sebagai pencerahan intelektual.",
    "Membangun jaringan internal dan eksternal kampus.",
  ],
};

// Deskripsi di bawah ini bersifat sementara. Silakan sesuaikan.
export const programBesar: ProgramBesar[] = [
  {
    singkatan: "PPI",
    nama: "Pameran Pendidikan Islam",
    deskripsi:
      "Pameran yang mengangkat gagasan Pendidikan Islam sebagai solusi atas persoalan pendidikan.",
    foto: "/foto-program/ppi.svg",
    cover: "/foto-program/cover-ppi.svg",
  },
  {
    singkatan: "Kurma",
    nama: "Kuliah Ramadhan",
    deskripsi: "Rangkaian kajian selama bulan Ramadhan untuk mahasiswa dan civitas akademik.",
    foto: "/foto-program/kurma.svg",
    cover: "/foto-program/cover-kurma.svg",
  },
  {
    singkatan: "PMB",
    nama: "Penerimaan Mahasiswa Baru",
    deskripsi: "Program penyambutan dan pengenalan KALAM kepada mahasiswa baru UPI.",
    foto: "/foto-program/pmb.svg",
    cover: "/foto-program/cover-pmb.svg",
  },
  {
    singkatan: "SERUNI",
    nama: "Seminar Khairunnisa",
    deskripsi: "Seminar keislaman Khairunnisa yang diselenggarakan KALAM.",
    foto: "/foto-program/seruni.svg",
    cover: "/foto-program/cover-seruni.svg",
  },
];

// Nama-nama kegiatan rutinan.
export const kegiatanRutinan: string[] = [
  "NGOPI KALAM",
  "KEKALAM",
  "Dirasah Islamiyyah",
  "DINAMIKA",
  "Re-Divan",
  "KARIMAH",
  "Dirasah Jama'i",
  "FORSIVA",
];
