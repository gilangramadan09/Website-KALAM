interface StatCardProps {
  nilai: string | number;
  label: string;
  keterangan?: string;
}

export default function StatCard({ nilai, label, keterangan }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-primary-100 bg-white p-6 text-center shadow-[0_2px_16px_rgba(25,67,80,0.06)]">
      <p className="text-5xl font-extrabold tracking-tight text-primary-800 md:text-6xl">{nilai}</p>
      <span className="mx-auto mt-3 block h-1 w-10 rounded-full bg-gold-400" aria-hidden="true" />
      <p className="mt-3 text-base font-bold text-slate-800">{label}</p>
      {keterangan && <p className="mt-0.5 text-sm text-slate-500">{keterangan}</p>}
    </div>
  );
}
