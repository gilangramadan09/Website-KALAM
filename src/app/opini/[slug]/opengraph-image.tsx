import { ImageResponse } from "next/og";
import { cariOpini, semuaOpini } from "@/lib/opini";
import { formatTanggal } from "@/lib/format";

// Kartu pratinjau 1200×630 untuk dibagikan (WhatsApp, Telegram, dsb).
// Dibangkitkan saat build, jadi tidak perlu berkas gambar biner di repo.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return semuaOpini().map((o) => ({ slug: o.slug }));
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
