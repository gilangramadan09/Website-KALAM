import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import { formatTanggal } from "@/lib/format";
import { cariOpiniPublik, semuaOpini } from "@/lib/opini";

// Slug file lama dibuat saat build; slug baru dari dashboard admin
// dibuat saat pertama dibuka, lalu diperbarui berkala (ISR).
export const revalidate = 60;

export function generateStaticParams() {
  return semuaOpini().map((o) => ({ slug: o.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hasil = await cariOpiniPublik(slug);
  if (!hasil) return { title: "Opini tidak ditemukan" };
  const opini = hasil.meta;
  const gambar = `/opini/${slug}/opengraph-image`;
  return {
    title: opini.judul,
    description: opini.ringkasan,
    openGraph: {
      title: opini.judul,
      description: opini.ringkasan,
      type: "article",
      url: `/opini/${slug}`,
      images: [{ url: gambar, width: 1200, height: 630, alt: opini.judul }],
    },
    twitter: {
      card: "summary_large_image",
      title: opini.judul,
      description: opini.ringkasan,
      images: [gambar],
    },
  };
}

export default async function BacaOpini({ params }: Props) {
  const { slug } = await params;
  const hasil = await cariOpiniPublik(slug);
  if (!hasil) notFound();
  const opini = hasil.meta;
  const isiHtml = hasil.isiHtml;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-16">
      <Link
        href="/opini"
        className="inline-flex items-center gap-1 text-base font-medium text-primary-700 hover:text-primary-900 hover:underline"
      >
        <span aria-hidden="true">&larr;</span> Semua opini
      </Link>

      <header className="mt-6">
        <Badge>{opini.kategori}</Badge>
        <h1 className="mt-4 font-sans text-3xl font-bold leading-tight text-primary-900 sm:text-4xl">
          {opini.judul}
        </h1>
        <p className="mt-4 text-base text-slate-500">
          Oleh <span className="font-medium text-slate-700">{opini.penulis}</span> &middot;{" "}
          {formatTanggal(opini.tanggal)}
        </p>
        <span className="mt-5 block h-1 w-14 rounded bg-gold-400" aria-hidden="true" />
      </header>

      {/* Sampul artikel bila ada; kalau belum ada, ilustrasi generik. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={opini.sampul ?? "/placeholder/opini.svg"}
        alt=""
        width={400}
        height={300}
        className="mt-8 h-auto w-full rounded-3xl shadow-[0_8px_32px_rgba(25,67,80,0.12)]"
      />

      {/* Isi berasal dari file Markdown lama atau dashboard admin (bukan input pengunjung). */}
      <div className="artikel mt-8" dangerouslySetInnerHTML={{ __html: isiHtml }} />

      <div className="mt-12 border-t border-primary-100 pt-6">
        <Link href="/opini" className="font-semibold text-primary-700 hover:underline">
          &larr; Kembali ke daftar opini
        </Link>
      </div>
    </article>
  );
}
