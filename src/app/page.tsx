import Button from "@/components/Button";
import Card from "@/components/Card";
import Section from "@/components/Section";
import StatCard from "@/components/StatCard";
import { kegiatanUtama, sekilasProfil } from "@/data/beranda";
import { site } from "@/data/site";
import { kegiatanRutinan, programBesar } from "@/data/tentang";

export default function Beranda() {
  return (
    <>
      {/* Hero — adaptasi Referensi 1: terang, headline tengah, kartu pratinjau, bukit teal */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f0f8f9_0%,#ffffff_75%)]">
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 text-center sm:px-6 md:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-1.5 text-sm font-semibold text-primary-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
            {site.kampus}
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight text-primary-900 sm:text-6xl lg:text-7xl">
            {site.nama}
          </h1>
          <span className="mx-auto mt-6 block h-1 w-16 rounded bg-gold-400" aria-hidden="true" />
          <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-primary-700 sm:text-xl">
            {site.kepanjangan} &mdash; {site.universitas}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            {site.profilSatuKalimat}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/tentang" varian="emas" besar>
              Tentang Kami
            </Button>
            <Button href="/opini" varian="garis" besar>
              Baca Opini
            </Button>
          </div>

          {/* Kartu pratinjau — slot "mockup produk" pada Referensi 1, diisi data situs sendiri */}
          <div className="relative mx-auto mt-14 w-full max-w-4xl text-left">
            <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-primary-900/15 ring-1 ring-primary-900/10 sm:rounded-3xl">
              {/* Bilah browser */}
              <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3 sm:px-5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </span>
                <span className="mx-auto rounded-full bg-white px-4 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
                  website-kalam.vercel.app
                </span>
                <span className="w-12" aria-hidden="true" />
              </div>
              {/* Isi pratinjau */}
              <div className="p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo-kalam.svg" alt="" width={36} height={36} className="h-9 w-9" />
                  <p className="font-extrabold tracking-tight text-primary-900">{site.nama}</p>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {kegiatanUtama.slice(0, 3).map((k) => (
                    <div
                      key={k.nama}
                      className="rounded-2xl border border-slate-100 bg-primary-50/60 p-4"
                    >
                      <p className="font-bold text-primary-900">{k.nama}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{k.deskripsi}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-slate-100 pt-5">
                  {sekilasProfil.angka.map((a) => (
                    <p key={a.label}>
                      <span className="text-xl font-extrabold tracking-tight text-primary-900">
                        {a.nilai}
                      </span>{" "}
                      <span className="text-sm text-slate-500">{a.label}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bukit teal — ilustrasi bawah hero pada Referensi 1, digambar ulang sesuai palet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="block h-28 w-full sm:h-40"
        >
          <path
            d="M0,130 C200,40 420,110 700,70 C980,30 1220,120 1440,60 L1440,220 L0,220 Z"
            fill="#8ec2c7"
            opacity="0.5"
          />
          <path
            d="M0,160 C240,90 480,170 720,120 C960,70 1200,165 1440,110 L1440,220 L0,220 Z"
            fill="#276b75"
          />
          <path
            d="M0,185 C300,130 560,200 840,160 C1120,120 1300,190 1440,155 L1440,220 L0,220 Z"
            fill="#194350"
          />
        </svg>
      </section>

      {/* Strip rutinan — slot "strip logo" pada Referensi 1, diisi nama-nama rutinan */}
      <section aria-label="Kegiatan rutinan" className="border-b border-slate-100 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            Kegiatan Rutinan
          </p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {kegiatanRutinan.map((nama) => (
              <li key={nama} className="text-sm font-bold text-slate-500">
                {nama}
              </li>
            ))}
          </ul>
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
