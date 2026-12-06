import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Kartu pratinjau 1200×630 untuk beranda dan halaman lain (WhatsApp, Telegram, dsb).
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function GambarSitus() {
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
          <div style={{ fontSize: 26, fontWeight: 700, color: "#d4a93a" }}>
            website-kalam.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
