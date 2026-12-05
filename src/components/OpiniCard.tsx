import Link from "next/link";
import Badge from "@/components/Badge";
import { formatTanggal } from "@/lib/format";
import type { OpiniMeta } from "@/lib/types";

export default function OpiniCard({ opini }: { opini: OpiniMeta }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_16px_rgba(25,67,80,0.06)] transition hover:-translate-y-1 hover:border-gold-300 hover:shadow-[0_12px_36px_rgba(25,67,80,0.14)]">
      <div>
        <Badge>{opini.kategori}</Badge>
      </div>
      <h3 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-primary-900">
        <Link href={`/opini/${opini.slug}`} className="after:absolute after:inset-0 hover:underline">
          {opini.judul}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{opini.ringkasan}</p>
      <p className="mt-5 border-t border-primary-50 pt-4 text-sm text-slate-500">
        {opini.penulis} &middot; {formatTanggal(opini.tanggal)}
      </p>
    </article>
  );
}
