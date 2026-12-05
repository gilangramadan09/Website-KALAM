import type { Kegiatan } from "@/lib/types";

// =====================================================================
// DATA BERANDA
// Program Kerja Besar diambil dari data/tentang.ts.
// Deskripsi kegiatan di bawah bersifat sementara. Silakan sesuaikan.
// =====================================================================

// Angka ringkas beranda, ditulis manual di sini.
const totalAnggota = "80+";
const jumlahDepartemen = 3;

export const sekilasProfil = {
  paragraf:
    "LDK KALAM UPI adalah organisasi dakwah kampus berbasis kajian Islam di UPI Kampus Bumi Siliwangi. Dengan anggota lebih dari 80 mahasiswa, KALAM bergerak melalui tiga departemen: DKK, DIK, dan DPP.",
  angka: [
    { nilai: totalAnggota, label: "Anggota" },
    { nilai: String(jumlahDepartemen), label: "Departemen", keterangan: "DKK, DIK, DPP" },
    { nilai: "1998", label: "Berawal sejak" },
  ],
};

export const kegiatanUtama: Kegiatan[] = [
  {
    nama: "Dirasah Islamiyyah",
    deskripsi: "Kajian Islam terjadwal untuk memperdalam tsaqofah Islam.",
    foto: "/foto-program/dirasah-islamiyyah.svg",
    fotoPosisi: "center 35%",
  },
  {
    nama: "NGOPI KALAM",
    deskripsi: "Forum diskusi santai seputar isu keislaman dan kekinian.",
    foto: "/foto-program/ngopi-kalam.svg",
  },
  {
    nama: "KEKALAM",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
    foto: "/foto-program/kekalam.svg",
  },
  {
    nama: "DINAMIKA",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
    foto: "/foto-program/dinamika.svg",
  },
  {
    nama: "Re-Divan",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
    foto: "/foto-program/re-divan.svg",
  },
  {
    nama: "KARIMAH",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
    foto: "/foto-program/karimah.svg",
  },
  {
    nama: "Dirasah Jama'i",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
    foto: "/foto-program/dirasah-jamai.svg",
  },
];

// Reel Instagram pilihan untuk Beranda. URL memakai permalink bersih (tanpa parameter pelacak).
// Link kedua dari Gilang ("Rekap Proker") ternyata URL yang sama dengan yang pertama,
// jadi baru satu reel yang tampil — tambah entri baru di sini kalau sudah ada link reel lainnya.
export const reelsBeranda: { judul: string; url: string }[] = [
  {
    judul: "Profil LDK KALAM UPI",
    url: "https://www.instagram.com/reel/DPIvp9gkYxG/",
  },
];
