import Button from "@/components/Button";
import Card from "@/components/Card";
import IslamicPattern from "@/components/IslamicPattern";
import Section from "@/components/Section";
import StatCard from "@/components/StatCard";
import { kegiatanUtama, sekilasProfil } from "@/data/beranda";
import { site } from "@/data/site";
import { programBesar } from "@/data/tentang";

export default function Beranda() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-900 text-white">
        <IslamicPattern className="text-gold-300 opacity-[0.07]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="font-serif text-5xl font-bold leading-tight text-white sm:text-6xl">
              {site.nama}
            </h1>
            <span className="mt-4 block h-1 w-14 rounded bg-gold-400" aria-hidden="true" />
            <p className="mt-5 text-lg font-medium text-gold-200 sm:text-xl">
              {site.kepanjangan} &mdash; {site.universitas}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-primary-100">
              {site.profilSatuKalimat}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/tentang" varian="emas" besar>
                Tentang Kami
              </Button>
              <Button href="/opini" varian="garisTerang" besar>
                Baca Opini
              </Button>
            </div>
          </div>
          <div className="mx-auto w-56 sm:w-72 md:w-full md:max-w-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-kalam.svg" alt="Logo LDK KALAM UPI" width={522} height={520} className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* Sekilas profil */}
      <Section id="profil" judul="Sekilas Profil" nada="krem">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-lg leading-8 text-slate-700">{sekilasProfil.paragraf}</p>
            <div className="mt-6">
              <Button href="/profil" varian="garis">
                Lihat Profil &amp; Struktur
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {sekilasProfil.angka.map((a) => (
              <StatCard key={a.label} nilai={a.nilai} label={a.label} keterangan={a.keterangan} />
            ))}
          </div>
        </div>
      </Section>

      {/* Kegiatan utama */}
      <Section
        id="kegiatan"
        judul="Kegiatan Utama"
        subjudul="Agenda rutin yang menjadi ruang belajar, berdiskusi, dan berkarya bersama."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kegiatanUtama.map((k) => (
            <Card key={k.nama} className="border-l-4 border-l-gold-400">
              <h3 className="font-serif text-xl font-bold text-primary-900">{k.nama}</h3>
              <p className="mt-2 text-base leading-7 text-slate-600">{k.deskripsi}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Program kerja besar */}
      <Section
        id="program"
        judul="Program Kerja Besar"
        subjudul="Program unggulan KALAM yang diselenggarakan setiap periode."
        nada="hijau"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {programBesar.map((p) => (
            <div
              key={p.singkatan}
              className="rounded-2xl border border-primary-700 bg-primary-800 p-5 sm:p-6"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-gold-300">
                {p.singkatan}
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-white">{p.nama}</h3>
              <p className="mt-2 text-base leading-7 text-primary-100">{p.deskripsi}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
