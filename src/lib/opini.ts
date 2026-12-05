import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { daftarOpini } from "@/data/opini";
import type { OpiniMeta } from "@/lib/types";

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
