import type { Agenda, Pengumuman } from "@/lib/types";
import { kegiatanRutinan, programBesar } from "@/data/tentang";
import { departemen } from "@/data/struktur";

// =====================================================================
// DATA DASHBOARD (TAMPILAN SAJA, TANPA DATA PRIBADI ANGGOTA)
// Jangan menaruh nomor HP, email, atau data individu di file ini.
// =====================================================================

export const dashboard = {
  // Ditulis manual, contoh: "80+"
  totalAnggota: "80+",

  // Tiga angka berikut dihitung otomatis dari file data lain.
  jumlahDepartemen: departemen.length,
  jumlahKegiatanRutinan: kegiatanRutinan.length,
  jumlahProgramBesar: programBesar.length,
};

// Agenda ditampilkan jika tanggalnya hari ini atau sesudahnya (diurutkan otomatis).
// CONTOH: ganti dengan agenda asli. Format tanggal: YYYY-MM-DD
export const agenda: Agenda[] = [
  {
    id: "agenda-1",
    judul: "[CONTOH] Dirasah Islamiyyah Pekanan",
    tanggal: "2026-12-19",
    waktu: "15.30 WIB",
    tempat: "Lokasi menyusul (contoh)",
  },
  {
    id: "agenda-2",
    judul: "[CONTOH] NGOPI KALAM",
    tanggal: "2027-01-09",
    waktu: "16.00 WIB",
    tempat: "Lokasi menyusul (contoh)",
  },
  {
    id: "agenda-3",
    judul: "[CONTOH] Rapat Pengurus Bulanan",
    tanggal: "2027-01-16",
    waktu: "13.00 WIB",
    tempat: "Sekretariat KALAM (contoh)",
  },
];

// CONTOH: ganti dengan pengumuman asli. Pengumuman terbaru tampil paling atas.
export const pengumuman: Pengumuman[] = [
  {
    id: "info-1",
    judul: "[CONTOH] Pengumuman Singkat",
    isi: "Ini hanya contoh pengumuman. Ganti dengan informasi asli di data/dashboard.ts.",
    tanggal: "2026-12-01",
  },
  {
    id: "info-2",
    judul: "[CONTOH] Peminjaman Buku",
    isi: "Katalog buku dapat dilihat di halaman Peminjaman Buku.",
    tanggal: "2026-11-20",
  },
];
