import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/Card";
import KartuProgram from "@/components/KartuProgram";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { detailProgramBesar, slugProgram } from "@/data/program-detail";
import { kedudukan, kegiatanRutinan, programBesar, sejarah, tujuan } from "@/data/tentang";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Sejarah, kedudukan, tujuan, dan kegiatan LDK KALAM UPI.",
};

export default function Tentang() {
  return (
    <>
      <PageHeader
        judul="Tentang KALAM"
        subjudul="Sejarah, kedudukan, tujuan, dan kegiatan LDK KALAM UPI."
      />

      <Section judul="Sejarah">
        <ol className="relative ml-3 space-y-8 border-l-2 border-gold-300 pl-6">
          {sejarah.map((s) => (
            <li key={s.tanggal} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-gold-400"
              />
              <p className="text-sm font-semibold uppercase tracking-wide text-gold-600">
                {s.tanggal}
              </p>
              <h3 className="mt-1 font-sans text-xl font-bold text-primary-900">{s.judul}</h3>
              <p className="mt-1 text-base text-slate-600">{s.isi}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section judul="Kedudukan dan Asas" nada="krem">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <p className="text-sm font-semibold uppercase tracking-wide text-gold-600">Berkedudukan di</p>
            <p className="mt-2 text-lg font-medium text-primary-900">{kedudukan.tempat}</p>
          </Card>
          <Card>
            <p className="text-sm font-semibold uppercase tracking-wide text-gold-600">Berasaskan</p>
            <p className="mt-2 text-lg font-medium text-primary-900">{kedudukan.asas}</p>
          </Card>
        </div>
      </Section>

      <Section judul="Tujuan Organisasi" subjudul={`Sebagaimana tercantum dalam ${tujuan.rujukan}.`}>
        <ol className="space-y-4">
          {tujuan.butir.map((t, i) => (
            <li key={t} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-800 font-sans text-base font-bold text-white">
                {String.fromCharCode(97 + i)}
              </span>
              <p className="pt-1 text-lg leading-8 text-slate-700">{t}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section judul="Program Kerja Besar" nada="krem">
        <div className="grid gap-4 sm:grid-cols-2">
          {programBesar.map((p) => (
            <KartuProgram key={p.singkatan} detail={detailProgramBesar(p)} varian="besar-ringkas" />
          ))}
        </div>
      </Section>

      <Section judul="Kegiatan Rutinan">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kegiatanRutinan.map((k) => (
            <li key={k}>
              <Link
                href={`/program/${slugProgram(k)}`}
                className="block rounded-2xl border border-primary-100 bg-primary-50 px-4 py-4 text-center text-base font-bold text-primary-900 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md"
              >
                {k}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
