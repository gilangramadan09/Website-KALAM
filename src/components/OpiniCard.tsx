import Link from "next/link";
import IslamicPattern from "@/components/IslamicPattern";
import { formatTanggal } from "@/lib/format";
import type { OpiniMeta } from "@/lib/types";

export default function OpiniCard({ opini }: { opini: OpiniMeta }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_2px_16px_rgba(25,67,80,0.07)] transition hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(25,67,80,0.14)]">
      {/* Cover — gambar sampul bila ada, kalau tidak blok teal berpola seperti sampul artikel LSPI */}
      <div className="relative h-44 overflow-hidden bg-primary-800">
        {opini.sampul ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={opini.sampul} alt="" className="h-full w-full object-cover" />
        ) : (
          <IslamicPattern id={`pola-opini-${opini.slug}`} className="text-white/10" />
        )}
        <span className="absolute bottom-3 left-4 rounded-full bg-primary-950/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          {opini.kategori}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold leading-snug tracking-tight text-primary-900">
          <Link href={`/opini/${opini.slug}`} className="after:absolute after:inset-0 hover:underline">
            {opini.judul}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{opini.ringkasan}</p>
        <p className="mt-5 border-t border-primary-50 pt-4 text-sm text-slate-500">
          {opini.penulis} &middot; {formatTanggal(opini.tanggal)}
        </p>
      </div>
    </article>
  );
}
