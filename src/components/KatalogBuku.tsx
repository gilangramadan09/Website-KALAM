"use client";

import { useMemo, useState } from "react";
import Badge from "@/components/Badge";
import IslamicPattern from "@/components/IslamicPattern";
import type { BukuTampil } from "@/lib/buku";

// Urutan kategori mengikuti katalog perpustakaan KALAM.
const URUTAN_KATEGORI = [
  "Keislaman",
  "Ilmu dan Pengetahuan Umum",
  "Pemikiran, Filosofis, dan Majalah",
  "Elektronik",
  "Tentang KALAM & UPI",
  "Tanpa Kategori",
];

function SampulBuku({ buku }: { buku: BukuTampil }) {
  const [gagal, setGagal] = useState(false);

  // Tanpa cover (atau cover gagal dimuat): cover desain — judul (dan penulis
  // bila ada) di atas blok teal berpola Islam, senada dengan kartu lain.
  if (!buku.cover || gagal) {
    return (
      <div className="relative flex h-56 flex-col items-center justify-center overflow-hidden bg-primary-800 px-6 text-center">
        <IslamicPattern id={`pola-buku-${buku.id}`} className="text-white/10" />
        <span aria-hidden="true" className="relative mb-3 block h-0.5 w-10 rounded bg-gold-400" />
        <p className="relative line-clamp-4 text-base font-bold leading-snug text-white">
          {buku.judul}
        </p>
        {buku.penulis ? (
          <p className="relative mt-2 line-clamp-1 text-sm font-medium text-white/70">
            {buku.penulis}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="relative h-56 overflow-hidden bg-primary-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={buku.cover}
        alt={`Sampul ${buku.judul}`}
        loading="lazy"
        onError={() => setGagal(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export default function KatalogBuku({ buku }: { buku: BukuTampil[] }) {
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("Semua");

  const daftarKategori = useMemo(() => {
    const ada = new Set(buku.map((b) => b.kategori));
    const dikenal = URUTAN_KATEGORI.filter((k) => ada.has(k));
    // Kategori baru dari dashboard admin tetap muncul sebagai tombol.
    const baru = [...ada].filter((k) => !URUTAN_KATEGORI.includes(k)).sort();
    return ["Semua", ...dikenal, ...baru];
  }, [buku]);

  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return buku.filter((b) => {
      if (kategori !== "Semua" && b.kategori !== kategori) return false;
      if (!q) return true;
      return (
        b.judul.toLowerCase().includes(q) ||
        b.penulis.toLowerCase().includes(q)
      );
    });
  }, [buku, cari, kategori]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <label className="block">
          <span className="sr-only">Cari buku</span>
          <input
            type="search"
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Cari judul atau penulis…"
            className="w-full rounded-full border border-primary-200 bg-white px-5 py-3 text-base text-primary-900 outline-none transition placeholder:text-slate-400 focus:border-primary-700 focus:ring-2 focus:ring-primary-200"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {daftarKategori.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKategori(k)}
              aria-pressed={kategori === k}
              className={
                kategori === k
                  ? "rounded-full bg-primary-800 px-4 py-2 text-sm font-bold text-white shadow-sm"
                  : "rounded-full border border-primary-200 bg-white px-4 py-2 text-sm font-semibold text-primary-800 transition hover:border-primary-700"
              }
            >
              {k}
            </button>
          ))}
        </div>
        <p className="text-sm font-semibold text-slate-500" role="status">
          Menampilkan {hasil.length} dari {buku.length} buku
          {kategori !== "Semua" ? ` · ${kategori}` : ""}
          {cari.trim() ? ` · “${cari.trim()}”` : ""}
        </p>
      </div>

      {hasil.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-primary-100 bg-white p-8 text-center text-base text-slate-600">
          Tidak ada buku yang cocok. Coba kata kunci atau kategori lain.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((b) => (
            <li key={b.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-primary-100 bg-white shadow-[0_2px_16px_rgba(25,67,80,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(25,67,80,0.12)]">
                <SampulBuku buku={b} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge nada="abu">{b.kategori}</Badge>
                    <Badge nada={b.status === "Tersedia" ? "hijau" : "emas"}>{b.status}</Badge>
                  </div>
                  <h3 className="mt-3 font-sans text-lg font-bold leading-snug text-primary-900">
                    {b.judul}
                  </h3>
                  {b.penulis ? (
                    <p className="mt-1 text-base text-slate-600">{b.penulis}</p>
                  ) : null}
                  {b.penerbit || b.tahun ? (
                    <p className="mt-1 text-sm text-slate-500">
                      {[b.penerbit, b.tahun].filter(Boolean).join(" · ")}
                    </p>
                  ) : null}
                  {b.deskripsi ? (
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                      {b.deskripsi}
                    </p>
                  ) : null}
                  {b.jumlahEksemplar !== undefined ? (
                    <p className="mt-2 text-sm font-semibold text-slate-500">
                      {b.jumlahEksemplar} eksemplar
                    </p>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
