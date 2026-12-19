import type { MetadataRoute } from "next";
import { daftarOpini } from "@/data/opini";
import { semuaDetailProgram } from "@/data/program-detail";

const BASE = "https://website-kalam.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const halamanUtama = [
    "",
    "/tentang",
    "/visi-misi",
    "/opini",
    "/profil",
    "/inventaris",
  ].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const program = semuaDetailProgram().map((p) => ({
    url: `${BASE}/program/${p.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const opini = daftarOpini
    .filter((o) => !o.slug.startsWith("contoh-"))
    .map((o) => ({
      url: `${BASE}/opini/${o.slug}`,
      lastModified: new Date(o.tanggal),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...halamanUtama, ...program, ...opini];
}
