import Link from "next/link";
import Badge from "@/components/Badge";
import { formatTanggal } from "@/lib/format";
import type { OpiniMeta } from "@/lib/types";

export default function OpiniCard({ opini }: { opini: OpiniMeta }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-primary-100 bg-white p-5 shadow-sm transition hover:border-gold-300 hover:shadow-md sm:p-6">
      <div>
        <Badge>{opini.kategori}</Badge>
      </div>
      <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-primary-900">
        <Link href={`/opini/${opini.slug}`} className="after:absolute after:inset-0 hover:underline">
          {opini.judul}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{opini.ringkasan}</p>
      <p className="mt-4 border-t border-primary-50 pt-3 text-sm text-slate-500">
        {opini.penulis} &middot; {formatTanggal(opini.tanggal)}
      </p>
    </article>
  );
}
