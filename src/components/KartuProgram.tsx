import Link from "next/link";
import IslamicPattern from "./IslamicPattern";
import type { DetailProgram } from "@/lib/types";

// Satu kartu program yang bisa diklik — tautan ke halaman detail
// programnya (/program/<slug>). Tampilan kartu sama seperti sebelumnya;
// yang berubah hanya: elemennya <a> (Next.js Link), ada petunjuk
// "Lihat detail", dan hover diberi ring emas.
// Varian "besar-ringkas" dipakai di halaman Tentang (tanpa foto).
export default function KartuProgram({
  detail,
  varian,
}: {
  detail: DetailProgram;
  varian: "rutinan" | "besar" | "besar-ringkas";
}) {
  const foto = varian !== "besar-ringkas";
  // Gambar kartu memakai rasio 16:9 (aspect-video) agar cover tampil
  // utuh — judul dan keterangan di bawah cover tidak terpotong.
  // Sebelumnya tinggi tetap h-44/h-48 membuat cover ter-crop atas-bawah.
  // Kartu menampilkan COVER program sebagai gambar utama (foto asli
  // kegiatan tetap ada di halaman detail, Halaman 2 "Foto Kegiatan").
  const gambarKartu = detail.cover ?? detail.foto;
  const altKartu = detail.cover
    ? `Cover ${detail.namaLengkap ?? detail.judul}`
    : `Foto ${detail.namaLengkap ?? detail.judul}`;

  return (
    <Link
      href={`/program/${detail.id}`}
      aria-label={`Lihat detail ${detail.namaLengkap ?? detail.judul}`}
      className={
        varian === "besar-ringkas"
          ? "block w-full cursor-pointer rounded-3xl border border-primary-100 bg-white p-6 text-left shadow-[0_2px_16px_rgba(25,67,80,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(25,67,80,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          : "block w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-[0_2px_16px_rgba(25,67,80,0.07)] transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-2 hover:ring-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
      }
    >
      {foto &&
        (gambarKartu ? (
          <span className="relative block aspect-video overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={gambarKartu}
              alt={altKartu}
              style={{ objectPosition: detail.cover ? "center" : (detail.fotoPosisi ?? "center") }}
              className="h-full w-full object-cover"
            />
          </span>
        ) : (
          <span className="relative block aspect-video overflow-hidden bg-primary-800">
            <IslamicPattern
              id={`pola-kartu-program-${detail.id}`}
              className="text-white/10"
            />
          </span>
        ))}

      <span
        className={
          varian === "besar-ringkas" ? "block" : varian === "besar" ? "block p-6 sm:p-7" : "block p-6"
        }
      >
        {varian === "besar" && (
          <span className="block text-sm font-bold uppercase tracking-widest text-primary-700">
            {detail.judul}
          </span>
        )}
        {varian === "besar-ringkas" && (
          <span className="block text-sm font-bold uppercase tracking-widest text-gold-600">
            {detail.judul}
          </span>
        )}
        <span
          className={
            varian === "besar-ringkas"
              ? "mt-1 block font-sans text-xl font-bold text-primary-900"
              : varian === "besar"
                ? "mt-2 block font-sans text-xl font-extrabold tracking-tight text-primary-900"
                : "block font-sans text-xl font-extrabold tracking-tight text-primary-900"
          }
        >
          {detail.namaLengkap ?? detail.judul}
        </span>
        <span className="mt-2 block text-base leading-7 text-slate-600">{detail.deskripsi}</span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary-700">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5" />
            <circle cx="12" cy="8" r="0.5" fill="currentColor" />
          </svg>
          Lihat detail
        </span>
      </span>
    </Link>
  );
}
