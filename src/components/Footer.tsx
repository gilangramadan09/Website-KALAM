import Link from "next/link";
import { menuNav, site, tautanSosial } from "@/data/site";

export default function Footer() {
  const tahun = new Date().getFullYear();

  return (
    <footer className="bg-primary-950 text-primary-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold text-white">{site.nama}</p>
          <p className="mt-2 text-sm text-primary-200">{site.kepanjangan}</p>
          <address className="mt-4 text-sm not-italic leading-6 text-primary-200">
            {site.alamat}
          </address>
        </div>

        <nav aria-label="Tautan cepat">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">Halaman</p>
          <ul className="mt-3 space-y-2 text-sm">
            {menuNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">
            Media Sosial
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {tautanSosial.map((s) => (
              <li key={s.nama}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-800">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-primary-300 sm:px-6">
          &copy; {tahun} {site.nama}. Seluruh hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
