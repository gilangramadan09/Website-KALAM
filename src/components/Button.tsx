import Link from "next/link";
import type { ReactNode } from "react";

type Varian = "utama" | "emas" | "garis" | "garisTerang" | "pucat";

interface ButtonProps {
  href: string;
  children: ReactNode;
  varian?: Varian;
  besar?: boolean;
  eksternal?: boolean; // true = buka di tab baru
  className?: string;
}

const gayaVarian: Record<Varian, string> = {
  utama:
    "bg-primary-700 text-white shadow-md shadow-primary-900/20 hover:-translate-y-0.5 hover:bg-primary-800 hover:shadow-lg",
  emas:
    "bg-gold-400 text-primary-950 shadow-md shadow-gold-500/30 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-lg",
  garis:
    "border-2 border-primary-700 bg-white text-primary-800 shadow-sm hover:-translate-y-0.5 hover:bg-primary-50 hover:shadow-md",
  garisTerang:
    "border-2 border-white/70 text-white hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-lg",
  pucat:
    "bg-primary-100 text-primary-900 shadow-lg shadow-primary-950/20 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl",
};

export default function Button({
  href,
  children,
  varian = "utama",
  besar = false,
  eksternal = false,
  className = "",
}: ButtonProps) {
  const kelas = `inline-flex items-center justify-center rounded-full text-center font-bold transition-all active:scale-[0.98] ${
    besar ? "px-8 py-4 text-lg" : "px-6 py-3 text-base"
  } ${gayaVarian[varian]} ${className}`;

  if (eksternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={kelas}>
        {children}
        <span className="sr-only"> (dibuka di tab baru)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={kelas}>
      {children}
    </Link>
  );
}
