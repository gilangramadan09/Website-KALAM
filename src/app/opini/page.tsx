import type { Metadata } from "next";
import KategoriFilter from "@/components/KategoriFilter";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { kategoriOpini, pembukaOpini } from "@/data/opini";
import { semuaOpiniPublik } from "@/lib/opini";

export const metadata: Metadata = {
  title: "Opini",
  description: pembukaOpini,
};

// Opini terbit dari dashboard admin muncul paling lambat 60 detik
// sesudah diterbitkan, tanpa perlu deploy ulang.
export const revalidate = 60;

export default async function Opini() {
  const daftar = await semuaOpiniPublik();

  return (
    <>
      <PageHeader judul="Opini" subjudul={pembukaOpini} />
      <Section>
        <KategoriFilter daftar={daftar} kategori={kategoriOpini} />
      </Section>
    </>
  );
}
