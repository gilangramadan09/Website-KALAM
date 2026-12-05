import Link from "next/link";
import type { ReactNode } from "react";

type Varian = "utama" | "emas" | "garis" | "garisTerang";

interface ButtonProps {
  href: string;
  children: ReactNode;
  varian?: Varian;
  besar?: boolean;
  eksternal?: boolean; // true = buka di tab baru
  className?: string;
}

const gayaVarian: Record<Varian, string> = {
  utama: "bg-primary-700 text-white hover:bg-primary-800",
  emas: "bg-gold-400 text-primary-950 hover:bg-gold-300",
  garis: "border-2 border-primary-700 text-primary-800 hover:bg-primary-50",
  garisTerang: "border-2 border-white/70 text-white hover:bg-white/10",
};

export default function Button({
  href,
  children,
  varian = "utama",
  besar = false,
  eksternal = false,
  className = "",
}: ButtonProps) {
  const kelas = `inline-flex items-center justify-center rounded-full text-center font-semibold transition ${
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
