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
  },
  {
    nama: "Halqoh",
    deskripsi: "Pertemuan kelompok kecil untuk mengkaji dan membina pemahaman Islam.",
  },
  {
    nama: "Yasinan",
    deskripsi: "Pembacaan Surat Yasin bersama sebagai agenda kebersamaan.",
  },
  {
    nama: "NGOPI KALAM",
    deskripsi: "Forum diskusi santai seputar isu keislaman dan kekinian.",
  },
  {
    nama: "KEKALAM",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
  },
  {
    nama: "DINAMIKA",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
  },
  {
    nama: "Re-Divan",
    deskripsi: "Salah satu agenda rutinan KALAM. Deskripsi lengkap menyusul.",
  },
  {
    nama: "Mentoring",
    deskripsi: "Pembinaan anggota secara berkala.",
  },
  {
    nama: "Buletin KAFFAH",
    deskripsi: "Buletin kajian yang diterbitkan KALAM.",
  },
];
