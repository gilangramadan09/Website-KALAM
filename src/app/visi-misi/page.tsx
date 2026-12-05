import type { Metadata } from "next";
import Badge from "@/components/Badge";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { visiMisiJangkaPanjang, visiMisiTahunIni } from "@/data/visi-misi";
import type { BlokVisiMisi, Butir } from "@/lib/types";

export const metadata: Metadata = {
  title: "Visi-Misi",
  description: "Visi-misi jangka panjang (AD/ART) dan visi-misi tahun ini LDK KALAM UPI.",
};

function DaftarButir({ judul, data }: { judul: string; data: Butir }) {
  return (
    <div>
      <h3 className="font-sans text-xl font-bold text-primary-900">
        {judul}
        {data.rujukan && (
          <span className="ml-2 text-base font-medium text-gold-600">({data.rujukan})</span>
        )}
      </h3>
      {data.butir.length === 1 ? (
        <p className="mt-3 text-lg leading-8 text-slate-700">{data.butir[0]}</p>
      ) : (
        <ol className="mt-3 space-y-3">
          {data.butir.map((b, i) => (
            <li key={b} className="flex gap-3">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-800 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="text-lg leading-8 text-slate-700">{b}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function Blok({ blok, nada }: { blok: BlokVisiMisi; nada: "putih" | "krem" }) {
  return (
    <Section id={blok.id} nada={nada}>
      <div className="mb-8 max-w-2xl">
        <Badge nada="emas">{blok.label}</Badge>
        <h2 className="mt-3 font-sans text-3xl font-bold text-primary-900 md:text-4xl">{blok.judul}</h2>
        <span className="mt-3 block h-1 w-14 rounded bg-gold-400" aria-hidden="true" />
        <p className="mt-4 text-lg text-slate-600">{blok.keterangan}</p>
      </div>
      <div className="space-y-10 rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_16px_rgba(25,67,80,0.06)] sm:p-10">
        <DaftarButir judul="Visi" data={blok.visi} />
        <DaftarButir judul="Misi" data={blok.misi} />
      </div>
    </Section>
  );
}

export default function VisiMisi() {
  return (
    <>
      <PageHeader
        judul="Visi-Misi"
        subjudul="Dua blok terpisah: arah jangka panjang menurut AD/ART, dan arah tahun kepengurusan 2026."
      />
      <Blok blok={visiMisiJangkaPanjang} nada="putih" />
      <Blok blok={visiMisiTahunIni} nada="krem" />
    </>
  );
}
