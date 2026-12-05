"use client";

import { useState } from "react";
import OpiniCard from "@/components/OpiniCard";
import type { KategoriInfo, KategoriOpini, OpiniMeta } from "@/lib/types";

interface KategoriFilterProps {
  daftar: OpiniMeta[];
  kategori: KategoriInfo[];
}

type Pilihan = "Semua" | KategoriOpini;

export default function KategoriFilter({ daftar, kategori }: KategoriFilterProps) {
  const [aktif, setAktif] = useState<Pilihan>("Semua");

  const tampil = aktif === "Semua" ? daftar : daftar.filter((o) => o.kategori === aktif);
  const info = kategori.find((k) => k.nama === aktif);
  const pilihan: Pilihan[] = ["Semua", ...kategori.map((k) => k.nama)];

  return (
    <div>
      <div
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label="Filter kategori opini"
      >
        {pilihan.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setAktif(p)}
            aria-pressed={aktif === p}
            className={`shrink-0 rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ${
              aktif === p
                ? "border-primary-800 bg-primary-800 text-white shadow-md shadow-primary-900/20"
                : "border-primary-200 bg-white text-primary-800 shadow-sm hover:border-primary-400"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {info && <p className="mt-4 max-w-2xl text-base text-slate-600">{info.deskripsi}</p>}

      {tampil.length > 0 ? (
        <div className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tampil.map((o) => (
            <div key={o.slug} className="relative">
              <OpiniCard opini={o} />
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-primary-200 bg-krem p-8 text-center text-slate-600">
          Belum ada opini pada kategori ini.
        </p>
      )}
    </div>
  );
}
