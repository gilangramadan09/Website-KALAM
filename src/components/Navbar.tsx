"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { menuNav } from "@/data/site";

function menuAktif(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [terbuka, setTerbuka] = useState(false);
  const [lepasHero, setLepasHero] = useState(false);

  // Di Beranda navbar transparan di atas hero foto, lalu solid teal saat scroll (gaya LSPI).
  const diBeranda = pathname === "/";
  useEffect(() => {
    if (!diBeranda) return;
    const cek = () => setLepasHero(window.scrollY > 40);
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    return () => window.removeEventListener("scroll", cek);
  }, [diBeranda]);

  const transparan = diBeranda && !lepasHero;
  const gelap = diBeranda;

  return (
    <header
      className={`${diBeranda ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 transition-colors ${
        transparan
          ? "bg-transparent"
          : gelap
            ? "bg-primary-900/95 shadow-[0_1px_16px_rgba(10,30,38,0.35)] backdrop-blur-xl"
            : "border-b border-primary-100/70 bg-white/90 shadow-[0_1px_12px_rgba(25,67,80,0.06)] backdrop-blur-xl"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6"
        aria-label="Navigasi utama"
      >
        <Link href="/" className="flex items-center gap-3" onClick={() => setTerbuka(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-kalam.svg" alt="Logo LDK KALAM UPI" width={31} height={31} className="h-[31px] w-[31px]" />
          <span
            className={`text-lg font-extrabold tracking-tight ${
              gelap ? "text-white" : "text-primary-900"
            }`}
          >
            LDK KALAM UPI
          </span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {menuNav.map((item) => {
            const aktif = menuAktif(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    aktif
                      ? gelap
                        ? "bg-white/15 text-white shadow-md"
                        : "bg-primary-800 text-white shadow-md shadow-primary-900/20"
                      : gelap
                        ? "text-primary-100 hover:bg-white/10 hover:text-white"
                        : "text-slate-700 hover:bg-primary-50 hover:text-primary-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={`hidden rounded-full border-2 px-5 py-2 text-sm font-bold transition lg:inline-flex ${
              gelap
                ? "border-white/60 text-white hover:bg-white/10"
                : "border-primary-700 text-primary-800 hover:bg-primary-50"
            }`}
          >
            Masuk
          </Link>
          <Link
            href="/daftar"
            className="hidden rounded-full bg-gold-400 px-5 py-2.5 text-sm font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-lg lg:inline-flex"
          >
            Daftar
          </Link>

          {/* Tombol menu HP */}
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition lg:hidden ${
              gelap ? "text-white hover:bg-white/10" : "text-primary-900 hover:bg-primary-50"
            }`}
            aria-expanded={terbuka}
            aria-controls="menu-seluler"
            aria-label={terbuka ? "Tutup menu" : "Buka menu"}
            onClick={() => setTerbuka((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {terbuka ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Menu HP */}
      {terbuka && (
        <ul
          id="menu-seluler"
          className={`mx-4 mb-4 rounded-2xl px-2 py-2 shadow-xl lg:hidden ${
            gelap
              ? "border border-white/10 bg-primary-900 shadow-primary-950/40"
              : "border border-primary-100 bg-white shadow-primary-950/10"
          }`}
        >
          {menuNav.map((item) => {
            const aktif = menuAktif(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  onClick={() => setTerbuka(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                    aktif
                      ? gelap
                        ? "bg-white/15 text-white"
                        : "bg-primary-800 text-white"
                      : gelap
                        ? "text-primary-100 hover:bg-white/10"
                        : "text-slate-800 hover:bg-primary-50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li
            className={`mt-1 border-t pt-1 ${gelap ? "border-white/10" : "border-primary-100"}`}
          >
            <Link
              href="/login"
              onClick={() => setTerbuka(false)}
              className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                gelap ? "text-primary-100 hover:bg-white/10" : "text-slate-800 hover:bg-primary-50"
              }`}
            >
              Masuk
            </Link>
          </li>
          <li>
            <Link
              href="/daftar"
              onClick={() => setTerbuka(false)}
              className="block rounded-xl bg-gold-400 px-4 py-3 text-base font-bold text-primary-950"
            >
              Daftar
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
