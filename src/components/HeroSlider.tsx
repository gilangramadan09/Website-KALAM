"use client";

import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

export default function HeroSlider({
  slides,
  children,
}: {
  slides: Slide[];
  children: React.ReactNode;
}) {
  const [aktif, setAktif] = useState(0);
  const [jeda, setJeda] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || jeda) return;
    const id = setInterval(() => setAktif((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [slides.length, jeda]);

  const pindah = (arah: 1 | -1) =>
    setAktif((i) => (i + arah + slides.length) % slides.length);

  return (
    <section
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
      onMouseEnter={() => setJeda(true)}
      onMouseLeave={() => setJeda(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== aktif}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === aktif ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.src}
            alt={i === aktif ? s.alt : ""}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-primary-950/85 via-primary-900/65 to-primary-900/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary-950/60 to-transparent"
      />
      <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-28 text-center sm:px-6">
        {children}
      </div>
      <button
        type="button"
        onClick={() => pindah(-1)}
        aria-label="Slide sebelumnya"
        className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-primary-950/50 text-2xl text-white transition hover:bg-primary-950/70 sm:flex"
      >
        &#8249;
      </button>
      <button
        type="button"
        onClick={() => pindah(1)}
        aria-label="Slide berikutnya"
        className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-primary-950/50 text-2xl text-white transition hover:bg-primary-950/70 sm:flex"
      >
        &#8250;
      </button>
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setAktif(i)}
            aria-label={`Ke slide ${i + 1}`}
            aria-current={i === aktif}
            className={`h-2.5 rounded-full transition-all ${
              i === aktif ? "w-8 bg-gold-400" : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
