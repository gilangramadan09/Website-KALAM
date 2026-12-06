"use client";

import { useEffect, useRef, useState } from "react";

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
  // Posisi awal sentuhan, untuk mendeteksi geseran (swipe) di HP.
  const sentuh = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (slides.length < 2 || jeda) return;
    const id = setInterval(() => setAktif((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [slides.length, jeda]);

  const pindah = (arah: 1 | -1) =>
    setAktif((i) => (i + arah + slides.length) % slides.length);

  // Geser kiri = slide berikutnya, geser kanan = slide sebelumnya.
  // Ambang 50px dan harus lebih dominan horizontal daripada vertikal,
  // supaya scroll halaman ke atas/bawah tidak ikut menggeser slide.
  const mulaiSentuh = (e: React.TouchEvent) => {
    const t = e.touches[0];
    sentuh.current = { x: t.clientX, y: t.clientY };
  };
  const akhirSentuh = (e: React.TouchEvent) => {
    const awal = sentuh.current;
    sentuh.current = null;
    if (!awal) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - awal.x;
    const dy = t.clientY - awal.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      setJeda(true);
      pindah(dx < 0 ? 1 : -1);
      // Lanjutkan putar otomatis beberapa detik setelah digeser.
      window.setTimeout(() => setJeda(false), 8000);
    }
  };

  return (
    <section
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
      style={{ touchAction: "pan-y" }}
      onMouseEnter={() => setJeda(true)}
      onMouseLeave={() => setJeda(false)}
      onTouchStart={mulaiSentuh}
      onTouchEnd={akhirSentuh}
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
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setAktif(i)}
            aria-label={`Ke slide ${i + 1}`}
            aria-current={i === aktif}
            className={`h-3 rounded-full transition-all ${
              i === aktif ? "w-10 bg-gold-400" : "w-3 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
