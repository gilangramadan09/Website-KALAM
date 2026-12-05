"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { menuNav } from "@/data/site";

function menuAktif(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function LogoMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#174432" />
      <g fill="none" stroke="#e0c05a" strokeWidth="1.6">
        <rect x="11" y="11" width="18" height="18" />
        <rect x="11" y="11" width="18" height="18" transform="rotate(45 20 20)" />
      </g>
      <circle cx="20" cy="20" r="3" fill="#e0c05a" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [terbuka, setTerbuka] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary-100 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Navigasi utama"
      >
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setTerbuka(false)}>
          <LogoMark />
          <span className="font-serif text-lg font-bold text-primary-900">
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
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                    aktif
                      ? "bg-primary-800 text-white"
                      : "text-slate-700 hover:bg-primary-50 hover:text-primary-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Tombol menu HP */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-primary-900 hover:bg-primary-50 lg:hidden"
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
      </nav>

      {/* Menu HP */}
      {terbuka && (
        <ul id="menu-seluler" className="border-t border-primary-100 bg-white px-4 pb-4 pt-2 lg:hidden">
          {menuNav.map((item) => {
            const aktif = menuAktif(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  onClick={() => setTerbuka(false)}
                  className={`block rounded-lg px-3 py-3 text-base font-medium ${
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
