import type { Metadata } from "next";
import Card from "@/components/Card";
import OrgChart from "@/components/OrgChart";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import {
  bendaharaUmum,
  catatanStruktur,
  departemenNisa,
  departemenRijal,
  ketuaAnNisa,
  ketuaUmum,
  sekretarisJenderal,
} from "@/data/struktur";
import { profilRingkas } from "@/data/tentang";

export const metadata: Metadata = {
  title: "Profil & Struktur",
  description: "Profil singkat dan struktur organisasi LDK KALAM UPI.",
};

export default function Profil() {
  return (
    <>
      <PageHeader judul="Profil & Struktur" subjudul="Mengenal KALAM dan susunan kepengurusannya." />

      <Section judul="Profil Singkat">
        <p className="max-w-3xl text-lg leading-8 text-slate-700">{profilRingkas}</p>
      </Section>

      <Section
        judul="Struktur Organisasi"
        subjudul="Departemen Rijal dan Nisa berjalan terpisah, masing-masing dengan jalur pembinaannya sendiri."
        nada="krem"
      >
        <OrgChart
          ketuaUmum={ketuaUmum}
          sekretarisJenderal={sekretarisJenderal}
          bendaharaUmum={bendaharaUmum}
          ketuaAnNisa={ketuaAnNisa}
          departemenRijal={departemenRijal}
          departemenNisa={departemenNisa}
        />

        <Card className="mt-10">
          <h3 className="font-sans text-xl font-bold text-primary-900">Keterangan</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-slate-700">
            {catatanStruktur.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Card>
      </Section>
    </>
  );
}
