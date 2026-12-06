import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";
import { cariOpini, semuaOpini } from "@/lib/opini";
import { formatTanggal } from "@/lib/format";

// Kartu pratinjau 1200×630 untuk dibagikan (WhatsApp, Telegram, dsb).
// Kalau artikel punya sampul, kartunya memakai foto sampul itu sendiri
// (dibaca dari berkas sampul di public/); kalau belum ada sampul,
// kartunya memakai desain teks teal-emas.
// Dibangkitkan saat build, jadi tidak perlu berkas gambar biner di repo.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return semuaOpini().map((o) => ({ slug: o.slug }));
}

// Ambil JPEG yang tersimpan di dalam sampul (SVG pembungkus base64).
function fotoSampul(sampul?: string): string | null {
  if (!sampul) return null;
  try {
    const svg = readFileSync(path.join(process.cwd(), "public", sampul), "utf8");
    const cocok = svg.match(/base64,([^"']+)/);
    return cocok ? `data:image/jpeg;base64,${cocok[1]}` : null;
  } catch {
    return null;
  }
}

export default async function GambarOpini({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const opini = cariOpini(slug);
  const judul = opini?.judul ?? "Opini LDK KALAM UPI";
  const penulis = opini?.penulis ?? "LDK KALAM UPI";
  const kategori = opini?.kategori ?? "Opini";
  const tanggal = opini ? formatTanggal(opini.tanggal) : "";
  const foto = fotoSampul(opini?.sampul);

  // Kartu foto: foto sampul memenuhi kartu, dengan chip nama di pojok.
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
            style={{
              position: "absolute",
              top: 32,
              left: 48,
              display: "flex",
              alignItems: "center",
              gap: 12,
              backgroundColor: "rgba(10,30,38,0.75)",
              borderRadius: 999,
              padding: "10px 22px",
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: 3,
                color: "#d4a93a",
              }}
            >
              LDK KALAM UPI
            </div>
            <div
              style={{
                backgroundColor: "#d4a93a",
                color: "#0a1e26",
                fontSize: 22,
                fontWeight: 700,
                padding: "4px 14px",
                borderRadius: 999,
              }}
            >
              {kategori}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "rgba(10,30,38,0.82)",
              padding: "20px 48px",
            }}
          >
            <div style={{ fontSize: 24, color: "#e6f0f2" }}>
              {`Oleh ${penulis}${tanggal ? ` · ${tanggal}` : ""}`}
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#d4a93a" }}>
              website-kalam.vercel.app
            </div>
          </div>
        </div>
      ),
      { ...size },
    );
  }

  // Kartu teks (artikel yang belum punya sampul).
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
              display: "flex",
              alignItems: "center",
              gap: 16,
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
                backgroundColor: "#d4a93a",
                color: "#0a1e26",
                fontSize: 24,
                fontWeight: 700,
                padding: "6px 18px",
                borderRadius: 999,
              }}
            >
              {kategori}
            </div>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#ffffff",
            }}
          >
            {judul}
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
          <div style={{ fontSize: 26, color: "#cfe3e6" }}>
            {`Oleh ${penulis}${tanggal ? ` · ${tanggal}` : ""}`}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#d4a93a" }}>
            website-kalam.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
