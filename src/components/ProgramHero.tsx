"use client";

import { useState } from "react";
import IslamicPattern from "./IslamicPattern";
import type { DetailProgram } from "@/lib/types";

// Hero halaman detail program dengan 2 halaman/tab:
// Halaman 1 "Cover" — cover program (kartu judul) sebagai gambar utama.
// Halaman 2 "Foto Kegiatan" — foto asli kegiatan (foto tidak dihapus).
// Default: Cover, supaya wajah akhwat tidak langsung terlihat.
export default function ProgramHero({ detail }: { detail: DetailProgram }) {
  const adaCover = Boolean(detail.cover);
  const adaFoto = Boolean(detail.foto);
  const [tab, setTab] = useState<"cover" | "foto">(adaCover ? "cover" : "foto");

  const tampilCover = tab === "cover" && adaCover;
  const src = tampilCover ? detail.cover : detail.foto;
  const posisi = tampilCover ? "center" : (detail.fotoPosisi ?? "center");
  const alt = tampilCover
    ? `Cover ${detail.namaLengkap ?? detail.judul}`
    : `Foto ${detail.namaLengkap ?? detail.judul}`;

  const gayaTombol = (aktif: boolean) =>
    aktif
      ? "bg-primary-800 text-white shadow-sm"
      : "bg-white text-primary-800 hover:bg-primary-50";

  // Cover adalah kartu judul 16:9 dengan teks sampai ke tepi — tampilkan
  // utuh (object-contain) di atas latar hijau yang sama, supaya teks tidak
  // terpotong di layar sempit. Foto kegiatan tetap object-cover.
  const wadahHero = `relative mt-6 h-64 overflow-hidden rounded-3xl shadow-[0_8px_32px_rgba(25,67,80,0.12)] sm:h-80 md:h-96${tampilCover ? " bg-[#046A38]" : ""}`;
  const kelasGambar = tampilCover ? "h-full w-full object-contain" : "h-full w-full object-cover";

  return (
    <div>
      {adaCover && adaFoto && (
        <div
          role="tablist"
          aria-label="Pilih tampilan"
          className="mt-6 inline-flex rounded-full border border-primary-100 bg-white p-1 shadow-[0_2px_12px_rgba(25,67,80,0.06)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "cover"}
            onClick={() => setTab("cover")}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${gayaTombol(tab === "cover")}`}
          >
            Cover
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "foto"}
            onClick={() => setTab("foto")}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${gayaTombol(tab === "foto")}`}
          >
            Foto Kegiatan
          </button>
        </div>
      )}

      {src ? (
        <div className={wadahHero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            style={{ objectPosition: posisi }}
            className={kelasGambar}
          />
        </div>
      ) : (
        <div className="relative mt-6 h-56 overflow-hidden rounded-3xl bg-primary-800">
          <IslamicPattern id={`pola-detail-program-${detail.id}`} className="text-white/10" />
        </div>
      )}
    </div>
  );
}
