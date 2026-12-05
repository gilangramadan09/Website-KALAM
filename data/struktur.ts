import type { NodeJabatan } from "@/lib/types";

// =====================================================================
// DATA STRUKTUR ORGANISASI
// Untuk menambahkan nama pengurus, tambahkan baris  nama: "Nama Lengkap"
// pada jabatan yang bersangkutan.
// =====================================================================

export const ketuaUmum: NodeJabatan = {
  jabatan: "Ketua Umum",
  nama: "Gilang Ramadan",
  periode: "2026",
};

export const sekretarisJenderal: NodeJabatan = {
  jabatan: "Sekretaris Jenderal",
  // nama: "...",
};

export const bendaharaUmum: NodeJabatan = {
  jabatan: "Bendahara Umum",
  // nama: "...",
};

export const ketuaAnNisa: NodeJabatan = {
  jabatan: "Ketua Divisi An-Nisa",
  // nama: "...",
};

// Tiga departemen KALAM. Masing-masing punya versi Ikhwan dan versi Akhwat.
export const departemen = ["DKK", "DIK", "DPP"] as const;

export const catatanStruktur = [
  "DKK, DIK, dan DPP adalah tiga departemen KALAM. Masing-masing ada versi Ikhwan dan versi Akhwat.",
  "Departemen Rijal (Ikhwan) dan Nisa (Akhwat) terpisah.",
  "Ketua Umum membawahi langsung DKK, DIK, dan DPP (Ikhwan).",
  "Ketua Divisi An-Nisa membawahi langsung DKK, DIK, dan DPP (Akhwat). Ketua Umum tidak mengontrol langsung departemen Akhwat; jalurnya melalui Ketua Divisi An-Nisa.",
];
