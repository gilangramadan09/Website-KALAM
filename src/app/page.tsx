import Link from "next/link";
import Button from "@/components/Button";
import HeroSlider from "@/components/HeroSlider";
import IslamicPattern from "@/components/IslamicPattern";
import OpiniCard from "@/components/OpiniCard";
import Section from "@/components/Section";
import VideoKalam from "@/components/VideoKalam";
import { pembukaOpini } from "@/data/opini";
import { semuaOpini } from "@/lib/opini";
import { site } from "@/data/site";
import { kegiatanUtama, mottoBeranda, videoBeranda } from "@/data/beranda";
import { programBesar } from "@/data/tentang";
import { visiMisiTahunIni } from "@/data/visi-misi";

export default function Beranda() {
  const opiniTerbaru = semuaOpini().slice(0, 3);

  return (
    <>
      {/* Hero — gaya LSPI: slider foto full-bleed dengan overlay teal, teks di tengah */}
      <HeroSlider
        slides={[
          { src: "/foto-bersama-kalam.svg", alt: "Foto bersama anggota LDK KALAM UPI — PPI 2026" },
          { src: "/foto-bersama-kalam-2.svg", alt: "Foto bersama anggota LDK KALAM UPI — NGOPI KALAM" },
        ]}
      >
        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          {site.nama}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-primary-50 sm:text-xl">
          {site.profilSatuKalimat}
        </p>
        <div className="mt-9">
          <Button href="/tentang" varian="pucat" besar>
            Selengkapnya
          </Button>
        </div>
      </HeroSlider>

      {/* Pita pola geometris Islam — seperti LSPI */}
      <div aria-hidden="true" className="relative h-16 overflow-hidden bg-primary-950">
        <IslamicPattern id="pola-pita" className="text-white/15" />
      </div>

      {/* Motto + Visi-Misi — gaya LSPI */}
      <section className="bg-[#f9fafb] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug tracking-tight text-primary-900 md:text-[2rem] md:leading-[1.3]">
            {mottoBeranda.awal}
            <span className="font-extrabold text-gold-500">{mottoBeranda.sorotan}</span>
            {mottoBeranda.akhir}
          </p>
          <span className="mx-auto mt-6 block h-1.5 w-16 rounded-full bg-gold-400" aria-hidden="true" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Visi */}
            <article className="rounded-2xl border-t-4 border-primary-800 bg-white p-7 shadow-[0_2px_16px_rgba(25,67,80,0.07)] sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#e5ecef] text-primary-800" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-primary-900">Visi Kami</h2>
              <ul className="mt-4 space-y-3">
                {visiMisiTahunIni.visi.butir.map((b) => (
                  <li key={b} className="text-base leading-7 text-slate-600">
                    {b}
                  </li>
                ))}
              </ul>
            </article>
            {/* Misi */}
            <article className="rounded-2xl border-t-4 border-primary-800 bg-white p-7 shadow-[0_2px_16px_rgba(25,67,80,0.07)] sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#e5ecef] text-primary-800" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1" fill="currentColor" />
                </svg>
              </span>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-primary-900">Misi Kami</h2>
              <ol className="mt-4 space-y-3">
                {visiMisiTahunIni.misi.butir.map((b, i) => (
                  <li key={b} className="flex gap-3 text-base leading-7 text-slate-600">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e5ecef] text-sm font-bold text-primary-800">
                      {i + 1}
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </section>

      {/* Opini Terbaru — gaya LSPI */}
      <section className="bg-[#f9fafb] pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
            <header className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-primary-900 md:text-[2.5rem] md:leading-[1.15]">
                Opini Terbaru
              </h2>
              <span className="mt-4 block h-1.5 w-16 rounded-full bg-gold-400" aria-hidden="true" />
              <p className="mt-5 text-lg leading-8 text-slate-600">{pembukaOpini}</p>
            </header>
            <Link
              href="/opini"
              className="font-bold text-primary-800 hover:text-primary-900 hover:underline"
            >
              Lihat Semua Opini &rarr;
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {opiniTerbaru.map((o) => (
              <OpiniCard key={o.slug} opini={o} />
            ))}
          </div>
        </div>
      </section>

      {/* Tentang Kami — dua video pilihan */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
            <header className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-primary-900 md:text-[2.5rem] md:leading-[1.15]">
                Tentang Kami
              </h2>
              <span className="mt-4 block h-1.5 w-16 rounded-full bg-gold-400" aria-hidden="true" />
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Kenali KALAM lewat dua video ini — putar langsung di sini, atau buka di Instagram.
              </p>
            </header>
            <a
              href="https://www.instagram.com/kalamupi/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-primary-800 hover:text-primary-900 hover:underline"
            >
              Lihat Instagram &rarr;
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {videoBeranda.map((v) => (
              <VideoKalam
                key={v.label}
                label={v.label}
                videoUrl={v.videoUrl}
                poster={v.poster}
                instagramUrl={v.instagramUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Kegiatan utama — gaya datar LSPI */}
      <Section
        id="kegiatan"
        judul="Kegiatan Utama"
        subjudul="Agenda rutin yang menjadi ruang belajar, berdiskusi, dan berkarya bersama."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {kegiatanUtama.map((k) => (
            <article
              key={k.nama}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_2px_16px_rgba(25,67,80,0.07)] transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              {k.foto ? (
                <div className="relative h-44 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={k.foto}
                    alt={`Foto kegiatan ${k.nama}`}
                    style={{ objectPosition: k.fotoPosisi ?? "center" }}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative h-44 overflow-hidden bg-primary-800">
                  <IslamicPattern
                    id={`pola-kegiatan-${k.nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="text-white/10"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-extrabold tracking-tight text-primary-900">{k.nama}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600">{k.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Program kerja besar — gaya datar LSPI */}
      <Section
        id="program"
        judul="Program Kerja Besar"
        subjudul="Program unggulan KALAM yang diselenggarakan setiap periode."
        nada="krem"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {programBesar.map((p) => (
            <article
              key={p.singkatan}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_2px_16px_rgba(25,67,80,0.07)] transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              {p.foto ? (
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.foto}
                    alt={`Foto ${p.nama}`}
                    style={{ objectPosition: p.fotoPosisi ?? "center" }}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative h-48 overflow-hidden bg-primary-800">
                  <IslamicPattern
                    id={`pola-program-${p.singkatan.toLowerCase()}`}
                    className="text-white/10"
                  />
                </div>
              )}
              <div className="p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-widest text-primary-700">
                  {p.singkatan}
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight text-primary-900">{p.nama}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600">{p.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
