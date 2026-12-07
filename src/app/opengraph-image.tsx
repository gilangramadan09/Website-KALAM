import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

// Kartu pratinjau 1200×630 untuk beranda dan halaman lain (WhatsApp, Telegram, dsb).
// Tampilannya mengikuti hero landing page: foto bersama pertama (PPI 2026)
// memenuhi kartu, dengan gradasi teal seperti di hero dan judul di atasnya.
// Dibangkitkan saat build, jadi tidak perlu berkas gambar biner di repo.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Ambil JPEG yang tersimpan di dalam sampul (SVG pembungkus base64).
function fotoHero(): string | null {
  try {
    const svg = readFileSync(
      path.join(process.cwd(), "public", "foto-bersama-kalam.svg"),
      "utf8",
    );
    const cocok = svg.match(/base64,([^"']+)/);
    return cocok ? `data:image/jpeg;base64,${cocok[1]}` : null;
  } catch {
    return null;
  }
}

export default function GambarSitus() {
  const foto = fotoHero();

  // Kartu foto: seperti hero di awal landing page.
  if (foto) {
    return new ImageResponse(
      (
        <div
          style={{
            position: "relative",
            display: "flex",
            width: "100%",
            height: "100%",
            backgroundColor: "#194350",
            fontFamily: "sans-serif",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={foto}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage:
                "linear-gradient(90deg, rgba(10,30,38,0.9), rgba(25,67,80,0.55))",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 72,
              left: 64,
              display: "flex",
              flexDirection: "column",
              width: 820,
            }}
          >
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: 4,
                color: "#d4a93a",
              }}
            >
              LDK KALAM UPI
            </div>
            <div
              style={{
                marginTop: 24,
                fontSize: 58,
                fontWeight: 800,
                lineHeight: 1.12,
                color: "#ffffff",
              }}
            >
              {site.kepanjangan}
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 27,
                lineHeight: 1.45,
                color: "#dcebed",
              }}
            >
              {site.profilSatuKalimat}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 64,
              right: 64,
              bottom: 40,
              display: "flex",
              borderTop: "2px solid rgba(212,169,58,0.5)",
              paddingTop: 20,
            }}
          >
            <div style={{ fontSize: 25, color: "#cfe3e6" }}>
              Opini · Program · Inventaris Buku
            </div>
          </div>
        </div>
      ),
      { ...size },
    );
  }

  // Kartu teks (cadangan kalau foto hero tidak terbaca).
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: "#194350",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 4,
              color: "#d4a93a",
            }}
          >
            LDK KALAM UPI
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#ffffff",
            }}
          >
            {site.kepanjangan}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#cfe3e6",
            }}
          >
            {site.profilSatuKalimat}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(212,169,58,0.5)",
            paddingTop: 24,
          }}
        >
          <div style={{ fontSize: 26, color: "#cfe3e6" }}>Opini · Program · Inventaris Buku</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
