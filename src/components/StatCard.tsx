interface StatCardProps {
  nilai: string | number;
  label: string;
  keterangan?: string;
}

export default function StatCard({ nilai, label, keterangan }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-primary-100 bg-white p-5 text-center shadow-sm">
      <p className="font-serif text-4xl font-bold text-primary-800 md:text-5xl">{nilai}</p>
      <p className="mt-1 text-base font-semibold text-slate-800">{label}</p>
      {keterangan && <p className="mt-0.5 text-sm text-slate-500">{keterangan}</p>}
    </div>
  );
}
