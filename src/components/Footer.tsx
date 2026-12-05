import Link from "next/link";
import IslamicPattern from "@/components/IslamicPattern";
import { menuNav, site, tautanSosial } from "@/data/site";

export default function Footer() {
  const tahun = new Date().getFullYear();

  return (
    <footer className="bg-primary-950 text-primary-100">
      {/* Pita pola geometris Islam — seperti LSPI */}
      <div aria-hidden="true" className="relative h-14 overflow-hidden bg-primary-950">
        <IslamicPattern id="pola-footer" className="text-white/15" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-3 text-2xl font-extrabold tracking-tight text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-kalam.svg" alt="Logo LDK KALAM UPI" width={31} height={31} className="h-[31px] w-[31px]" />
            {site.nama}
          </p>
          <p className="mt-3 text-sm leading-6 text-primary-200">{site.kepanjangan}</p>
          <address className="mt-4 text-sm not-italic leading-6 text-primary-200">
            {site.alamat}
          </address>
        </div>

        <nav aria-label="Tautan cepat">
          <p className="text-sm font-bold uppercase tracking-wider text-gold-300">Halaman</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {menuNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-gold-300">
            Media Sosial
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {tautanSosial.map((s) => (
              <li key={s.nama}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-800/80">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-primary-300 sm:px-6">
          &copy; {tahun} {site.nama}. Seluruh hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
