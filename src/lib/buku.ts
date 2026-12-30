import { katalogBuku } from "@/data/buku";
import { supabaseServer, type BukuDb } from "@/lib/supabase";
import type { Buku } from "@/lib/types";

// Katalog publik: buku dari database admin bergabung dengan katalog
// lama dari berkas (260 buku), tanpa menghilangkan yang lama.
// Buku database tampil lebih dulu karena paling baru ditambahkan.

export interface BukuTampil extends Buku {
  penerbit?: string;
  tahun?: number | null;
  jumlahEksemplar?: number;
  deskripsi?: string;
}

function tampilDariDb(baris: BukuDb): BukuTampil {
  return {
    id: `db-${baris.id}`,
    judul: baris.judul,
    penulis: baris.penulis,
    kategori: baris.kategori,
    status: baris.status,
    cover: baris.sampul_url ?? undefined,
    penerbit: baris.penerbit || undefined,
    tahun: baris.tahun,
    jumlahEksemplar: baris.jumlah_eksemplar,
    deskripsi: baris.deskripsi || undefined,
  };
}

export async function semuaBukuPublik(): Promise<BukuTampil[]> {
  const supabase = supabaseServer();
  if (!supabase) return katalogBuku;
  const { data, error } = await supabase
    .from("buku")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return katalogBuku;
  return [...(data as BukuDb[]).map(tampilDariDb), ...katalogBuku];
}
