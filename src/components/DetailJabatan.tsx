"use client";

import { useEffect } from "react";
import type { DetailJabatan } from "@/lib/types";

// Jendela detail satu jabatan/departemen di bagan struktur.
// Menutup lewat tombol ×, klik backdrop, atau tombol Escape.
export default function DetailJabatanModal({
  detail,
  onTutup,
}: {
  detail: DetailJabatan | null;
  onTutup: () => void;
}) {
  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onTutup();
    };
    document.addEventListener("keydown", onKey);
    const sebelumnya = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = sebelumnya;
    };
  }, [detail, onTutup]);

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-jabatan-judul"
    >
      {/* Backdrop — klik untuk menutup */}
      <div aria-hidden="true" onClick={onTutup} className="absolute inset-0 cursor-pointer bg-primary-950/70" />

      <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8">
        <button
          type="button"
          onClick={onTutup}
          aria-label="Tutup jendela detail"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-primary-50 text-xl font-bold leading-none text-primary-900 transition hover:bg-primary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          ×
        </button>

        <span className="inline-flex rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary-800">
          {detail.kelompok}
        </span>
        <h2
          id="detail-jabatan-judul"
          className="mt-3 pr-10 font-sans text-2xl font-extrabold tracking-tight text-primary-900"
        >
          {detail.jabatan}
        </h2>
        {detail.namaLengkap && (
          <p className="mt-1 text-base font-semibold text-primary-800">{detail.namaLengkap}</p>
        )}

        <p className="mt-3 text-base leading-7 text-slate-700">
          <span className="font-bold text-primary-900">Pemegang: </span>
          {detail.pemegang ? (
            detail.pemegang
          ) : (
            <span className="italic text-slate-500">Ketua departemen belum diisi</span>
          )}
          {detail.periode ? ` · Periode ${detail.periode}` : ""}
        </p>

        <h3 className="mt-6 font-sans text-base font-extrabold text-primary-900">Fungsi</h3>
        <p className="mt-2 text-base leading-7 text-slate-700">{detail.fungsi}</p>

        <h3 className="mt-6 font-sans text-base font-extrabold text-primary-900">Tugas</h3>
        <ol className="mt-3 space-y-3">
          {detail.tugas.map((t, i) => (
            <li key={t} className="flex gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-800 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="text-base leading-7 text-slate-700">{t}</p>
            </li>
          ))}
        </ol>

        {detail.wewenang && (
          <>
            <h3 className="mt-6 font-sans text-base font-extrabold text-primary-900">Wewenang</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-slate-700">
              {detail.wewenang.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </>
        )}

        {detail.konteks &&
          detail.konteks.map((k) => (
            <p
              key={k}
              className="mt-4 rounded-r-xl border-l-4 border-gold-400 bg-krem px-4 py-3 text-sm leading-7 text-primary-900"
            >
              {k}
            </p>
          ))}

        <p className="mt-6 border-t border-primary-100 pt-4 text-base leading-7 text-slate-700">
          <span className="font-bold text-primary-900">Bertanggung jawab kepada: </span>
          {detail.bertanggungJawabKepada}
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-500">Sumber: {detail.dasar}</p>
      </div>
    </div>
  );
}
