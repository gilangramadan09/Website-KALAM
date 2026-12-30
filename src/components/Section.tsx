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
  krem: "bg-[#f5f8f9]",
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
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${latar[nada]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {(judul || subjudul) && (
          <header className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
            {judul && (
              <h2
                className={`text-3xl font-extrabold tracking-tight md:text-[2.5rem] md:leading-[1.15] ${
                  gelap ? "text-white" : "text-primary-900"
                }`}
              >
                {judul}
              </h2>
            )}
            <span className="mx-auto mt-4 block h-1.5 w-16 rounded-full bg-gold-400" aria-hidden="true" />
            {subjudul && (
              <p className={`mt-5 text-lg leading-8 ${gelap ? "text-primary-100" : "text-slate-600"}`}>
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
