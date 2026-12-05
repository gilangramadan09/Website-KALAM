import type { ReactNode } from "react";

type Nada = "putih" | "krem" | "hijau";

interface SectionProps {
  id?: string;
  judul?: string;
  subjudul?: string;
  nada?: Nada;
  children: ReactNode;
  className?: string;
}

const latar: Record<Nada, string> = {
  putih: "bg-white",
  krem: "bg-krem",
  hijau: "bg-primary-900 text-white",
};

export default function Section({
  id,
  judul,
  subjudul,
  nada = "putih",
  children,
  className = "",
}: SectionProps) {
  const gelap = nada === "hijau";

  return (
    <section id={id} className={`scroll-mt-20 py-14 md:py-20 ${latar[nada]} ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {(judul || subjudul) && (
          <header className="mb-8 max-w-2xl md:mb-12">
            {judul && (
              <h2
                className={`font-serif text-3xl font-bold md:text-4xl ${
                  gelap ? "text-white" : "text-primary-900"
                }`}
              >
                {judul}
              </h2>
            )}
            <span className="mt-3 block h-1 w-14 rounded bg-gold-400" aria-hidden="true" />
            {subjudul && (
              <p className={`mt-4 text-lg ${gelap ? "text-primary-100" : "text-slate-600"}`}>
                {subjudul}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
