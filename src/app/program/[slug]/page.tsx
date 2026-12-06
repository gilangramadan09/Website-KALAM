import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import IslamicPattern from "@/components/IslamicPattern";
import KartuProgram from "@/components/KartuProgram";
import { cariDetailProgram, semuaDetailProgram } from "@/data/program-detail";

// Halaman detail satu program kerja (Program Kerja Besar atau rutinan).
// Hanya slug yang terdaftar di data program yang tersedia.
// CATATAN WARNA: semua elemen bersama (badge, judul, kotak catatan,
// tombol) memakai warna yang IDENTIK untuk kedua jenis program — tidak
// ada perbedaan warna antara Program Kerja Besar dan Rutinan.
export const dynamicParams = false;

export function generateStaticParams() {
  return semuaDetailProgram().map((d) => ({ slug: d.id }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = cariDetailProgram(slug);
  if (!detail) return { title: "Program tidak ditemukan" };
  return {
    title: detail.namaLengkap ?? detail.judul,
    description: detail.deskripsi,
  };
}

export default async function DetailProgramPage({ params }: Props) {
  const { slug } = await params;
  const detail = cariDetailProgram(slug);
  if (!detail) notFound();

  const adaDetailLengkap =
    Boolean(detail.tujuan) ||
    Boolean(detail.waktu) ||
    Boolean(detail.rangkaian && detail.rangkaian.length > 0) ||
    Boolean(detail.penanggungJawab) ||
    Boolean(detail.tautan && detail.tautan.length > 0);

  const lainnya = semuaDetailProgram().filter((d) => d.id !== detail.id);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-base font-medium text-primary-700 hover:text-primary-900 hover:underline"
      >
        <span aria-hidden="true">&larr;</span> Beranda
      </Link>

      {/* Foto hero */}
      {detail.foto ? (
        <div className="relative mt-6 h-64 overflow-hidden rounded-3xl shadow-[0_8px_32px_rgba(25,67,80,0.12)] sm:h-80 md:h-96">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={detail.foto}
            alt={`Foto ${detail.namaLengkap ?? detail.judul}`}
            style={{ objectPosition: detail.fotoPosisi ?? "center" }}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="relative mt-6 h-56 overflow-hidden rounded-3xl bg-primary-800">
          <IslamicPattern id={`pola-detail-program-${detail.id}`} className="text-white/10" />
        </div>
      )}

      <header className="mt-8">
        {/* Badge jenis — warna sama untuk Program Kerja Besar dan Rutinan */}
        <Badge>{detail.jenis === "besar" ? "Program Kerja Besar" : "Rutinan"}</Badge>
        {detail.namaLengkap && (
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-primary-700">
            {detail.judul}
          </p>
        )}
        <h1 className="mt-2 font-sans text-3xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-4xl">
          {detail.namaLengkap ?? detail.judul}
        </h1>
        <span className="mt-5 block h-1 w-14 rounded bg-gold-400" aria-hidden="true" />
      </header>

      <p className="mt-6 text-lg leading-8 text-slate-700">{detail.deskripsi}</p>

      {detail.tujuan && (
        <section className="mt-10">
          <h2 className="font-sans text-xl font-extrabold text-primary-900">Tujuan</h2>
          <p className="mt-3 text-base leading-7 text-slate-700">{detail.tujuan}</p>
        </section>
      )}

      {detail.waktu && (
        <section className="mt-10">
          <h2 className="font-sans text-xl font-extrabold text-primary-900">
            Waktu Pelaksanaan
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-700">{detail.waktu}</p>
        </section>
      )}

      {detail.rangkaian && detail.rangkaian.length > 0 && (
        <section className="mt-10">
          <h2 className="font-sans text-xl font-extrabold text-primary-900">
            Rangkaian Kegiatan
          </h2>
          <ol className="mt-4 space-y-3">
            {detail.rangkaian.map((r, i) => (
              <li key={r} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-800 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-base leading-7 text-slate-700">{r}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {detail.penanggungJawab && (
        <p className="mt-10 border-t border-primary-100 pt-6 text-base leading-7 text-slate-700">
          <span className="font-bold text-primary-900">Penanggung jawab: </span>
          {detail.penanggungJawab}
        </p>
      )}

      {detail.tautan && detail.tautan.length > 0 && (
        <section className="mt-10">
          <h2 className="font-sans text-xl font-extrabold text-primary-900">Tautan Terkait</h2>
          <ul className="mt-4 space-y-3">
            {detail.tautan.map((t) => (
              <li key={t.url}>
                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:text-primary-900 hover:underline"
                >
                  {t.label}
                  <span aria-hidden="true">&nearr;</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!adaDetailLengkap && (
        <p className="mt-10 rounded-r-xl border-l-4 border-gold-400 bg-krem px-4 py-3 text-sm leading-7 text-primary-900">
          Detail lengkap (tujuan, jadwal, rangkaian) menyusul.
        </p>
      )}

      {/* Program lainnya */}
      <section className="mt-14 border-t border-primary-100 pt-10">
        <h2 className="font-sans text-2xl font-extrabold tracking-tight text-primary-900">
          Program lainnya
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {lainnya.map((d) => (
            <KartuProgram
              key={d.id}
              detail={d}
              varian={d.jenis === "besar" ? "besar" : "rutinan"}
            />
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/"
            className="font-semibold text-primary-700 hover:text-primary-900 hover:underline"
          >
            &larr; Kembali ke Beranda
          </Link>
        </div>
      </section>
    </article>
  );
}
