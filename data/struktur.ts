import type { Departemen, NodeJabatan } from "@/lib/types";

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
  nama: "Ridwan Chandra Kholid Nasution",
};

export const bendaharaUmum: NodeJabatan = {
  jabatan: "Bendahara Umum",
  nama: "Faqihatun Nisa",
};

export const ketuaAnNisa: NodeJabatan = {
  jabatan: "Ketua Divisi An-Nisa",
  nama: "Nisriina Syahida",
};

// Tiga departemen KALAM. Masing-masing punya versi Ikhwan dan versi Akhwat.
// Jalur Rijal (Ikhwan) — dibawahi langsung Ketua Umum.
export const departemenRijal: Departemen[] = [
  { singkatan: "DKK", label: "DKK", kepala: "Dika Fihara" },
  { singkatan: "DIK", label: "DIK", kepala: "Rifqi Ahmad Fauzan" },
  { singkatan: "DPP", label: "DPP", kepala: "Muhammad Farel Azka" },
];

// Jalur Nisa (Akhwat) — dibawahi langsung Ketua Divisi An-Nisa.
// Ketua departemennya belum diisi; label memakai "Nisa".
export const departemenNisa: Departemen[] = [
  { singkatan: "DKK", label: "DKK Nisa" },
  { singkatan: "DIK", label: "DIK Nisa" },
  { singkatan: "DPP", label: "DPP Nisa" },
];

export const catatanStruktur = [
  "DKK, DIK, dan DPP adalah tiga departemen KALAM. Masing-masing ada versi Ikhwan dan versi Akhwat.",
  "Departemen Rijal (Ikhwan) dan Nisa (Akhwat) terpisah.",
  "Ketua Umum membawahi langsung DKK, DIK, dan DPP (Ikhwan).",
  "Ketua Divisi An-Nisa membawahi langsung DKK, DIK, dan DPP (Akhwat). Ketua Umum tidak mengontrol langsung departemen Akhwat; jalurnya melalui Ketua Divisi An-Nisa.",
];
