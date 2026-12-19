import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://website-kalam.vercel.app"),
  title: {
    default: `${site.nama} | ${site.kepanjangan}`,
    template: `%s | ${site.nama}`,
  },
  description: site.profilSatuKalimat,
  keywords: [
    "LDK KALAM UPI",
    "KALAM UPI",
    "Lembaga Dakwah Kampus UPI",
    "Kajian Islam Mahasiswa UPI",
    "UKM Islam UPI",
    "dakwah kampus Bandung",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: site.nama,
    description: site.profilSatuKalimat,
    siteName: site.nama,
    locale: "id_ID",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.nama }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.nama,
    description: site.profilSatuKalimat,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#194350",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={montserrat.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "LDK KALAM UPI",
              alternateName: "Lembaga Dakwah Kampus Kajian Islam Mahasiswa UPI",
              url: "https://website-kalam.vercel.app",
              logo: "https://website-kalam.vercel.app/logo-kalam.svg",
              description: site.profilSatuKalimat,
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Universitas Pendidikan Indonesia, Kampus Bumi Siliwangi, Jl. Dr. Setiabudi No. 229",
                addressLocality: "Bandung",
                addressRegion: "Jawa Barat",
                postalCode: "40154",
                addressCountry: "ID",
              },
              sameAs: [
                "https://www.instagram.com/kalamupi/",
                "https://www.youtube.com/@KalamUpiInfo",
                "https://www.tiktok.com/@kalamupi",
              ],
            }),
          }}
        />
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-primary-950"
        >
          Lompat ke konten
        </a>
        <Navbar />
        <main id="konten" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
