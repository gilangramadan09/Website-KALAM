import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { daftarOpini } from "@/data/opini";
import type { OpiniMeta } from "@/lib/types";
import { supabaseServer, type OpiniDb } from "@/lib/supabase";

// Hanya dipakai di server (saat build). Isi artikel dibaca dari data/opini/*.md
const FOLDER_OPINI = path.join(process.cwd(), "data", "opini");

export function semuaOpini(): OpiniMeta[] {
  return [...daftarOpini].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}

export function cariOpini(slug: string): OpiniMeta | undefined {
  return daftarOpini.find((o) => o.slug === slug);
}

export function bacaIsiOpini(berkas: string): string {
  const markdown = fs.readFileSync(path.join(FOLDER_OPINI, berkas), "utf-8");
  return marked.parse(markdown, { async: false, gfm: true }) as string;
}

// ---------------------------------------------------------------------
// Opini dari database admin (Supabase), digabung dengan opini file lama.
// Opini file (Haazim Zubair, Prof. Eka) tetap tampil apa adanya; opini
// baru cukup ditambah admin lewat dashboard, tanpa mengubah GitHub.
// Bila slug database sama dengan slug file, versi database yang tampil
// (cara memindahkan artikel lama ke dashboard bila suatu saat mau).
// ---------------------------------------------------------------------

function metaDariDb(baris: OpiniDb): OpiniMeta {
  return {
    slug: baris.slug,
    judul: baris.judul,
    penulis: baris.penulis,
    tanggal: baris.tanggal,
    ringkasan: baris.ringkasan,
    kategori: baris.kategori,
    berkas: "",
    sampul: baris.sampul_url ?? undefined,
  };
}

async function opiniTerbitDariDb(): Promise<OpiniDb[]> {
  const supabase = supabaseServer();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("opini")
    .select("*")
    .eq("status", "terbit")
    .order("tanggal", { ascending: false });
  if (error || !data) return [];
  return data as OpiniDb[];
}

/** Semua opini publik: terbit dari database + opini file lama. */
export async function semuaOpiniPublik(): Promise<OpiniMeta[]> {
  const dariDb = (await opiniTerbitDariDb()).map(metaDariDb);
  const slugDb = new Set(dariDb.map((o) => o.slug));
  const dariFile = semuaOpini().filter((o) => !slugDb.has(o.slug));
  return [...dariDb, ...dariFile].sort((a, b) =>
    b.tanggal.localeCompare(a.tanggal),
  );
}

export interface OpiniPublik {
  meta: OpiniMeta;
  isiHtml: string;
}

/** Satu opini publik beserta isi HTML-nya, dari database atau file. */
export async function cariOpiniPublik(
  slug: string,
): Promise<OpiniPublik | undefined> {
  const supabase = supabaseServer();
  if (supabase) {
    const { data } = await supabase
      .from("opini")
      .select("*")
      .eq("slug", slug)
      .eq("status", "terbit")
      .maybeSingle();
    if (data) {
      const baris = data as OpiniDb;
      return {
        meta: metaDariDb(baris),
        isiHtml: marked.parse(baris.isi, { async: false, gfm: true }) as string,
      };
    }
  }
  const dariFile = cariOpini(slug);
  if (!dariFile) return undefined;
  return { meta: dariFile, isiHtml: bacaIsiOpini(dariFile.berkas) };
}
