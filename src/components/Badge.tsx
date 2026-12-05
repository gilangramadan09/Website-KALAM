import type { ReactNode } from "react";

type Nada = "hijau" | "emas" | "abu";

interface BadgeProps {
  nada?: Nada;
  children: ReactNode;
}

const gaya: Record<Nada, string> = {
  hijau: "bg-primary-50 text-primary-800 ring-primary-200",
  emas: "bg-gold-50 text-gold-600 ring-gold-200",
  abu: "bg-slate-100 text-slate-600 ring-slate-200",
};

export default function Badge({ nada = "hijau", children }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${gaya[nada]}`}
    >
      {children}
    </span>
  );
}
