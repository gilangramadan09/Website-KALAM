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

// Video pilihan untuk Beranda (bagian "Tentang Kami"). File video di-host di
// Google Drive KALAM (dibagikan publik) supaya tampil bersih tanpa
// embel-embel kartu Instagram; poster berupa SVG berisi gambar sampul.
export const videoBeranda: { label: string; videoUrl: string; poster: string; instagramUrl: string }[] = [
  {
    label: "Rekap Program Kerja",
    videoUrl: "https://drive.usercontent.google.com/download?id=1b5zHrR7zDAEvOIM1upb3DwjjMLp3MMaH&export=download",
    poster: "/poster-rekap.svg",
    instagramUrl: "https://www.instagram.com/reel/DPIwl8ska9O/",
  },
  {
    label: "Rekap Profil LDK KALAM",
    videoUrl: "https://drive.usercontent.google.com/download?id=1Nf6yx-ZAjr4hFHF4P2WegTaOfVkzO1OG&export=download",
    poster: "/poster-profil.svg",
    instagramUrl: "https://www.instagram.com/reel/DPIvp9gkYxG/",
  },
];
