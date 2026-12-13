import type { DetailProgram, Kegiatan, ProgramBesar } from "@/lib/types";
import { kegiatanUtama } from "@/data/beranda";
import { programBesar } from "@/data/tentang";

// =====================================================================
// DETAIL PROGRAM KERJA (untuk halaman detail /program/[slug])
// Deskripsi dan foto diambil dari data/tentang.ts (programBesar) dan
// data/beranda.ts (kegiatanUtama). Field tujuan/waktu/rangkaian/
// penanggungJawab/tautan masih kosong — belum ada datanya, dan sengaja
// tidak diisi contoh. Halaman detail hanya menampilkan seksi yang
// datanya tersedia.
// =====================================================================

export function slugProgram(nama: string): string {
  return nama
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function detailProgramBesar(p: ProgramBesar): DetailProgram {
  return {
    id: slugProgram(p.singkatan),
    jenis: "besar",
    judul: p.singkatan,
    namaLengkap: p.nama,
    deskripsi: p.deskripsi,
    foto: p.foto,
    fotoPosisi: p.fotoPosisi,
    cover: p.cover,
    // tujuan, waktu, rangkaian, penanggungJawab, tautan: belum ada datanya
  };
}

export function detailRutinan(k: Kegiatan): DetailProgram {
  return {
    id: slugProgram(k.nama),
    jenis: "rutinan",
    judul: k.nama,
    deskripsi: k.deskripsi,
    foto: k.foto,
    fotoPosisi: k.fotoPosisi,
    cover: k.cover,
    // tujuan, waktu, rangkaian, penanggungJawab, tautan: belum ada datanya
  };
}

// Semua program (4 Program Kerja Besar + 7 rutinan) untuk rute detail.
export function semuaDetailProgram(): DetailProgram[] {
  return [
    ...programBesar.map(detailProgramBesar),
    ...kegiatanUtama.map(detailRutinan),
  ];
}

export function cariDetailProgram(slugCari: string): DetailProgram | undefined {
  return semuaDetailProgram().find((d) => d.id === slugCari);
}
