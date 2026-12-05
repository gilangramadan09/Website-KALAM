import type { Buku } from "@/lib/types";

// =====================================================================
// KATALOG BUKU
// Status ditulis manual: "Tersedia" atau "Dipinjam".
// 6 buku di bawah hanyalah CONTOH. Ganti dengan koleksi asli.
// =====================================================================

export const katalogBuku: Buku[] = [
  {
    id: "buku-1",
    judul: "[CONTOH] Judul Buku 1",
    penulis: "[Nama Penulis]",
    kategori: "Akidah",
    status: "Tersedia",
  },
  {
    id: "buku-2",
    judul: "[CONTOH] Judul Buku 2",
    penulis: "[Nama Penulis]",
    kategori: "Fikih",
    status: "Tersedia",
  },
  {
    id: "buku-3",
    judul: "[CONTOH] Judul Buku 3",
    penulis: "[Nama Penulis]",
    kategori: "Sirah",
    status: "Dipinjam",
  },
  {
    id: "buku-4",
    judul: "[CONTOH] Judul Buku 4",
    penulis: "[Nama Penulis]",
    kategori: "Pendidikan",
    status: "Tersedia",
  },
  {
    id: "buku-5",
    judul: "[CONTOH] Judul Buku 5",
    penulis: "[Nama Penulis]",
    kategori: "Pemikiran Islam",
    status: "Dipinjam",
  },
  {
    id: "buku-6",
    judul: "[CONTOH] Judul Buku 6",
    penulis: "[Nama Penulis]",
    kategori: "Tsaqofah",
    status: "Tersedia",
  },
];
