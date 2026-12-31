import { ImageResponse } from "next/og";

// Kartu pratinjau khusus Peta Isu (WhatsApp/Telegram): jaringan kata kunci
// ala VOSviewer digambar vektor datar tanpa foto, supaya berkasnya ringan
// dan terbaca sebagai thumbnail kecil.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Peta Isu LDK KALAM UPI — jaringan kata kunci isu regional, nasional, dan global";

type Simpul = {
  x: number;
  y: number;
  r: number;
  warna: string;
  label?: string;
};

// Posisi simpul di panel kanan (koordinat lokal panel 560x630).
const SIMPUL: Simpul[] = [
  { x: 150, y: 150, r: 52, warna: "#194350", label: "Bandung" },
  { x: 300, y: 105, r: 38, warna: "#2e7d6b", label: "Pendidikan" },
  { x: 445, y: 165, r: 46, warna: "#c0563b", label: "Palestina" },
  { x: 215, y: 300, r: 42, warna: "#d4a93a", label: "Ekonomi" },
  { x: 385, y: 320, r: 56, warna: "#35618e", label: "Teknologi" },
  { x: 130, y: 450, r: 36, warna: "#2e7d6b", label: "Lingkungan" },
  { x: 320, y: 480, r: 44, warna: "#194350", label: "Mahasiswa" },
  { x: 475, y: 455, r: 34, warna: "#7a5ea8", label: "Global" },
  { x: 70, y: 285, r: 20, warna: "#8fb8ad" },
  { x: 500, y: 300, r: 18, warna: "#d9a08a" },
  { x: 255, y: 195, r: 16, warna: "#b9cdd6" },
  { x: 445, y: 545, r: 20, warna: "#8fb8ad" },
  { x: 185, y: 560, r: 16, warna: "#d9c27a" },
];

const GARIS: Array<[number, number, number]> = [
  // [simpul A, simpul B, ketebalan]
  [0, 1, 5],
  [0, 3, 6],
  [0, 8, 3],
  [1, 2, 4],
  [1, 4, 5],
  [2, 4, 6],
  [2, 9, 3],
  [3, 4, 7],
  [3, 5, 5],
  [3, 6, 6],
  [4, 6, 5],
  [4, 7, 4],
  [5, 6, 5],
  [6, 7, 4],
  [6, 12, 3],
  [7, 11, 3],
  [0, 10, 3],
  [10, 4, 3],
];

export default function GambarPetaIsu() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#f5f8f9",
          fontFamily: "sans-serif",
        }}
      >
        {/* Jaringan kata kunci di kanan */}
        <svg
          width="560"
          height="630"
          viewBox="0 0 560 630"
          style={{ position: "absolute", top: 0, right: 0 }}
        >
          {GARIS.map(([a, b, tebal], i) => (
            <line
              key={i}
              x1={SIMPUL[a].x}
              y1={SIMPUL[a].y}
              x2={SIMPUL[b].x}
              y2={SIMPUL[b].y}
              stroke="#b9cdd6"
              strokeWidth={tebal}
            />
          ))}
          {SIMPUL.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.warna} fillOpacity={0.88} />
          ))}
        </svg>
        {SIMPUL.filter((s) => s.label).map((s) => (
          <div
            key={s.label}
            style={{
              position: "absolute",
              left: 640 + s.x - 90,
              top: s.y + s.r + 8,
              width: 180,
              display: "flex",
              justifyContent: "center",
              fontSize: 23,
              fontWeight: 700,
              color: "#23424e",
            }}
          >
            {s.label}
          </div>
        ))}

        {/* Teks di kiri */}
        <div
          style={{
            position: "absolute",
            top: 84,
            left: 64,
            display: "flex",
            flexDirection: "column",
            width: 560,
          }}
        >
          <div
            style={{
              fontSize: 29,
              fontWeight: 800,
              letterSpacing: 4,
              color: "#b8912f",
            }}
          >
            LDK KALAM UPI
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.02,
              color: "#12333f",
            }}
          >
            Peta Isu
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 31,
              lineHeight: 1.45,
              color: "#3d5a66",
            }}
          >
            Isu regional, nasional, dan global dipetakan langsung dari berita
            sumber kredibel.
          </div>
          <div
            style={{
              marginTop: 38,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 56,
                height: 6,
                backgroundColor: "#d4a93a",
                borderRadius: 3,
              }}
            />
            <div
              style={{
                marginLeft: 18,
                fontSize: 25,
                fontWeight: 700,
                color: "#194350",
              }}
            >
              website-kalam.vercel.app/peta-isu
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
