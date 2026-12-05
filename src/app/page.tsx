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
        <IslamicPattern className="text-gold-300 opacity-[0.08]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-primary-400/25 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-200">
              <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
              {site.kampus}
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {site.nama}
            </h1>
            <p className="mt-5 text-lg font-medium text-gold-200 sm:text-xl">
              {site.kepanjangan} &mdash; {site.universitas}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-primary-100">
              {site.profilSatuKalimat}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/tentang" varian="emas" besar>
                Tentang Kami
              </Button>
              <Button href="/opini" varian="garisTerang" besar>
                Baca Opini
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-0 -m-3 rounded-[2.5rem] bg-white/5 ring-1 ring-white/10"
            />
            <div className="relative rounded-[2rem] bg-white/[0.06] p-8 ring-1 ring-white/10 backdrop-blur-sm sm:p-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-kalam.svg" alt="Logo LDK KALAM UPI" width={522} height={520} className="h-auto w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Sekilas profil */}
      <Section id="profil" judul="Sekilas Profil" nada="krem">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-lg leading-8 text-slate-700">{sekilasProfil.paragraf}</p>
            <div className="mt-8">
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kegiatanUtama.map((k) => (
            <Card key={k.nama} className="border-l-4 border-l-gold-400">
              <h3 className="text-xl font-extrabold tracking-tight text-primary-900">{k.nama}</h3>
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
        <div className="grid gap-5 sm:grid-cols-2">
          {programBesar.map((p) => (
            <div
              key={p.singkatan}
              className="rounded-3xl border border-primary-700/60 bg-primary-800 p-6 shadow-lg shadow-primary-950/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:p-7"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-gold-300">
                {p.singkatan}
              </p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white">{p.nama}</h3>
              <p className="mt-2 text-base leading-7 text-primary-100">{p.deskripsi}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
