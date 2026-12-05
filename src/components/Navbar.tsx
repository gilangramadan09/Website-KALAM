"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { menuNav } from "@/data/site";

function menuAktif(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [terbuka, setTerbuka] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary-100/70 bg-white/90 shadow-[0_1px_12px_rgba(25,67,80,0.06)] backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6"
        aria-label="Navigasi utama"
      >
        <Link href="/" className="flex items-center gap-3" onClick={() => setTerbuka(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-kalam.svg" alt="Logo LDK KALAM UPI" width={44} height={44} className="h-11 w-11" />
          <span className="text-lg font-extrabold tracking-tight text-primary-900">
            LDK KALAM <span className="text-gold-600">UPI</span>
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
                      ? "bg-primary-800 text-white shadow-md shadow-primary-900/20"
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
            href="/peminjaman"
            className="hidden rounded-full bg-gold-400 px-5 py-2.5 text-sm font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-lg lg:inline-flex"
          >
            Pinjam Buku
          </Link>

          {/* Tombol menu HP */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-primary-900 hover:bg-primary-50 lg:hidden"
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
        <ul id="menu-seluler" className="mx-4 mb-4 rounded-2xl border border-primary-100 bg-white px-2 py-2 shadow-xl shadow-primary-950/10 lg:hidden">
          {menuNav.map((item) => {
            const aktif = menuAktif(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  onClick={() => setTerbuka(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                    aktif ? "bg-primary-800 text-white" : "text-slate-800 hover:bg-primary-50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}
