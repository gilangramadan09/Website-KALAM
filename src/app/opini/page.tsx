import type { Metadata } from "next";
import KategoriFilter from "@/components/KategoriFilter";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { kategoriOpini, pembukaOpini } from "@/data/opini";
import { semuaOpini } from "@/lib/opini";

export const metadata: Metadata = {
  title: "Opini",
  description: pembukaOpini,
};

export default function Opini() {
  const daftar = semuaOpini();

  return (
    <>
      <PageHeader judul="Opini" subjudul={pembukaOpini} />
      <Section>
        <KategoriFilter daftar={daftar} kategori={kategoriOpini} />
      </Section>
    </>
  );
}
