import type { MenuNav, TautanSosial } from "@/lib/types";

// =====================================================================
// DATA UMUM SITUS
// Edit file ini untuk mengganti nama, alamat, tautan media sosial,
// dan link Google Form peminjaman buku.
// =====================================================================

export const site = {
  nama: "LDK KALAM UPI",
  kepanjangan: "Lembaga Dakwah Kampus Kajian Islam Mahasiswa",
  universitas: "Universitas Pendidikan Indonesia",
  kampus: "Kampus Bumi Siliwangi",
  alamat:
    "Universitas Pendidikan Indonesia, Kampus Bumi Siliwangi, Jl. Dr. Setiabudi No. 229, Bandung, Jawa Barat 40154",
  profilSatuKalimat:
    "Organisasi dakwah kampus berbasis kajian Islam di UPI Kampus Bumi Siliwangi yang membina mahasiswa melalui kajian, karya tulis, dan pembinaan umat.",

  // GANTI dengan link Google Form peminjaman buku yang sebenarnya,
  // contoh: "https://forms.gle/xxxxxxxxxxxx"
  formPeminjamanUrl: "[GANTI_DENGAN_LINK_GOOGLE_FORM_PEMINJAMAN]",
};

export const menuNav: MenuNav[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Visi-Misi", href: "/visi-misi" },
  { label: "Opini", href: "/opini" },
  { label: "Profil & Struktur", href: "/profil" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Peminjaman Buku", href: "/peminjaman" },
];

// PLACEHOLDER: ganti URL dengan akun media sosial yang sebenarnya.
export const tautanSosial: TautanSosial[] = [
  { nama: "Instagram", url: "https://www.instagram.com/" },
  { nama: "YouTube", url: "https://www.youtube.com/" },
  { nama: "TikTok", url: "https://www.tiktok.com/" },
];
