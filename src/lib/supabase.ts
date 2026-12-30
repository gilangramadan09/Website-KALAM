import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { KategoriOpini } from "@/lib/types";

// Klien Supabase untuk database admin (login + opini).
// URL dan anon key datang dari environment variable; anon key memang
// dirancang tampil di browser, keamanan dijaga Row Level Security
// (lihat supabase/setup.sql). Tanpa env, fitur database nonaktif dan
// website tetap berjalan dengan opini dari file seperti sebelumnya.

// Fallback publik proyek website-kalam agar dashboard tetap jalan bila
// env Vercel belum terpasang; env tetap menang bila diisi.
const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://jpwdkfcapzjzeujshlmp.supabase.co";
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impwd2RrZmNhcHpqemV1anNobG1wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2MjExNzMsImV4cCI6MjExNDE5NzE3M30.2h3nF_0vhTa3fZczddXAtBRWaMdLcGdQspu4azHR4-o";

export const supabaseTerkonfigurasi = Boolean(url && anonKey);

let klienBrowser: SupabaseClient | null = null;

/** Klien untuk komponen browser (login, dashboard). Null bila env kosong. */
export function supabaseBrowser(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  if (!klienBrowser) {
    klienBrowser = createClient(url, anonKey);
  }
  return klienBrowser;
}

/** Klien sekali pakai untuk membaca opini terbit dari server. */
export function supabaseServer(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export type RoleAdmin = "admin" | "menunggu";

export interface ProfilAdmin {
  id: string;
  email: string;
  nama: string;
  role: RoleAdmin;
}

export type StatusOpini = "draf" | "terbit";

export interface OpiniDb {
  id: string;
  judul: string;
  slug: string;
  penulis: string;
  kategori: KategoriOpini;
  ringkasan: string;
  isi: string;
  sampul_url: string | null;
  status: StatusOpini;
  tanggal: string; // YYYY-MM-DD
  dibuat_oleh: string | null;
  created_at: string;
  updated_at: string;
}

export const KATEGORI_OPINI: KategoriOpini[] = [
  "Keislaman",
  "Pendidikan",
  "Pergaulan",
  "Politik",
];

/** Ubah judul menjadi slug URL: huruf kecil, angka, tanda hubung. */
export function buatSlug(judul: string): string {
  return judul
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/g, "");
}

export type StatusBukuDb = "Tersedia" | "Dipinjam";

export interface BukuDb {
  id: string;
  judul: string;
  penulis: string;
  kategori: string;
  penerbit: string;
  tahun: number | null;
  jumlah_eksemplar: number;
  status: StatusBukuDb;
  sampul_url: string | null;
  deskripsi: string;
  dibuat_oleh: string | null;
  created_at: string;
  updated_at: string;
}

/** Kategori mengikuti katalog perpustakaan lama (data/buku.ts). */
export const KATEGORI_BUKU = [
  "Keislaman",
  "Ilmu dan Pengetahuan Umum",
  "Pemikiran, Filosofis, dan Majalah",
  "Elektronik",
  "Tentang KALAM & UPI",
  "Tanpa Kategori",
];
