"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  bangunGugus,
  bangunJaringan,
  LABEL_TINGKAT,
  type BeritaIsu,
  type GugusIsu,
  type LevelIsu,
  type TingkatSumber,
} from "@/lib/peta-isu";

type FilterLevel = "semua" | LevelIsu;
type FilterWaktu = 1 | 3 | 7 | 0;
type Tampilan = "isu" | "kata";
type ModeKata = "jaringan" | "overlay" | "kepadatan";

const LABEL_LEVEL: Record<FilterLevel, string> = {
  semua: "Semua level",
  kampus: "Kampus UPI",
  regional: "Regional (Jabar)",
  nasional: "Nasional",
  global: "Global",
};

const LABEL_LEVEL_SINGKAT: Record<LevelIsu, string> = {
  kampus: "Kampus UPI",
  regional: "Regional",
  nasional: "Nasional",
  global: "Global",
};

const WARNA = [
  "#1f5761", "#b8892a", "#3e7d44", "#8c4a3c", "#4a6fa5",
  "#7a5c9e", "#c26d3d", "#37848d", "#966a22", "#5b8c5a",
];

const LEBAR = 880;
const TINGGI = 540;

interface Posisi {
  x: number;
  y: number;
}

function formatTanggal(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

function formatRentang(terawal: string, terbaru: string): string {
  if (!terawal || !terbaru) return "-";
  return `${formatTanggal(terawal)} – ${formatTanggal(terbaru)} WIB`;
}

function waktuRelatif(iso: string): string {
  const jam = Math.floor((Date.now() - new Date(iso).getTime()) / 3600000);
  if (jam < 1) return "baru saja";
  if (jam < 24) return `${jam} jam lalu`;
  return `${Math.floor(jam / 24)} hari lalu`;
}

/** Tata letak lingkaran gugus: yang terbesar di tengah-kiri, sisanya
 *  menyebar dengan tolakan menurut radius agar tidak bertumpuk. */
function tataLetakGugus(gugus: GugusIsu[], radius: (n: number) => number): Posisi[] {
  const pos: Posisi[] = gugus.map((g, i) => {
    if (i === 0) return { x: LEBAR * 0.36, y: TINGGI * 0.5 };
    const sudut = ((i - 1) / Math.max(gugus.length - 1, 1)) * Math.PI * 2 - Math.PI / 2;
    return {
      x: LEBAR * 0.52 + Math.cos(sudut) * LEBAR * 0.34,
      y: TINGGI * 0.5 + Math.sin(sudut) * TINGGI * 0.36,
    };
  });
  for (let iter = 0; iter < 240; iter++) {
    for (let i = 0; i < pos.length; i++) {
      for (let j = i + 1; j < pos.length; j++) {
        const dx = pos[j].x - pos[i].x;
        const dy = pos[j].y - pos[i].y;
        const d = Math.max(Math.hypot(dx, dy), 1);
        const minJarak = radius(gugus[i].jumlahBerita) + radius(gugus[j].jumlahBerita) + 26;
        if (d < minJarak) {
          const dorong = ((minJarak - d) / d) * 0.5;
          pos[i].x -= dx * dorong;
          pos[i].y -= dy * dorong;
          pos[j].x += dx * dorong;
          pos[j].y += dy * dorong;
        }
      }
    }
    pos.forEach((p, i) => {
      const r = radius(gugus[i].jumlahBerita);
      p.x = Math.min(LEBAR - r - 8, Math.max(r + 8, p.x));
      p.y = Math.min(TINGGI - r - 8, Math.max(r + 8, p.y));
    });
  }
  return pos;
}

/** Pecah nama gugus menjadi baris pendek untuk di dalam lingkaran. */
function barisNama(nama: string, maksKarakter: number): string[] {
  const kata = nama.replace(/,/g, "").split(" ");
  const baris: string[] = [];
  let kini = "";
  for (const k of kata) {
    if ((kini + " " + k).trim().length > maksKarakter && kini) {
      baris.push(kini);
      kini = k;
    } else {
      kini = (kini + " " + k).trim();
    }
  }
  if (kini) baris.push(kini);
  return baris.slice(0, 4);
}

/** Tata letak kata kunci: force-directed sederhana, simpul sedikit. */
function tataLetakKata(
  simpul: { id: string }[],
  garis: { a: string; b: string; asosiasi: number }[]
): Map<string, Posisi> {
  const pos = new Map<string, Posisi>();
  const n = simpul.length;
  simpul.forEach((s, i) => {
    const sudut = (i / Math.max(n, 1)) * Math.PI * 2;
    const radius = 90 + (i % 5) * 42;
    pos.set(s.id, {
      x: LEBAR / 2 + Math.cos(sudut) * radius * 1.45,
      y: TINGGI / 2 + Math.sin(sudut) * radius,
    });
  });
  if (n === 0) return pos;
  const maksAsosiasi = Math.max(...garis.map((g) => g.asosiasi), 1e-9);
  for (let iter = 0; iter < 300; iter++) {
    const gaya = new Map<string, Posisi>(simpul.map((s) => [s.id, { x: 0, y: 0 }]));
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = pos.get(simpul[i].id)!;
        const b = pos.get(simpul[j].id)!;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) {
          dx = (i - j) * 0.7;
          dy = 0.7;
          d2 = dx * dx + dy * dy;
        }
        const d = Math.sqrt(d2);
        const tolak = Math.min(56000 / d2, 9);
        const ga = gaya.get(simpul[i].id)!;
        const gb = gaya.get(simpul[j].id)!;
        ga.x += (dx / d) * tolak;
        ga.y += (dy / d) * tolak;
        gb.x -= (dx / d) * tolak;
        gb.y -= (dy / d) * tolak;
      }
    }
    for (const g of garis) {
      const a = pos.get(g.a);
      const b = pos.get(g.b);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.max(Math.hypot(dx, dy), 1);
      const target = 128 - 58 * (g.asosiasi / maksAsosiasi);
      const tarik = ((d - target) / d) * 0.04;
      const ga = gaya.get(g.a)!;
      const gb = gaya.get(g.b)!;
      ga.x += dx * tarik;
      ga.y += dy * tarik;
      gb.x -= dx * tarik;
      gb.y -= dy * tarik;
    }
    const redam = 1 - iter / 360;
    for (const s of simpul) {
      const p = pos.get(s.id)!;
      const g = gaya.get(s.id)!;
      g.x += (LEBAR / 2 - p.x) * 0.005;
      g.y += (TINGGI / 2 - p.y) * 0.005;
      p.x = Math.min(LEBAR - 52, Math.max(52, p.x + g.x * redam));
      p.y = Math.min(TINGGI - 34, Math.max(34, p.y + g.y * redam));
    }
  }
  return pos;
}

function warnaOverlay(t: number): string {
  const stops = [
    [0, "#3b5bdb"],
    [0.35, "#2f9e8f"],
    [0.6, "#94b83c"],
    [0.8, "#e3b505"],
    [1, "#c0392b"],
  ] as const;
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [t0, c0] = stops[i - 1];
      const [t1, c1] = stops[i];
      const f = (t - t0) / (t1 - t0);
      const hex = (c: string) => [1, 3, 5].map((p) => parseInt(c.slice(p, p + 2), 16));
      const a = hex(c0);
      const b = hex(c1);
      return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`;
    }
  }
  return "#c0392b";
}

export interface SumberInfo {
  nama: string;
  level: LevelIsu;
  tingkat: TingkatSumber;
  asal: string;
  jumlah: number;
}

export default function PetaIsu({
  berita,
  sumberAktif,
  diambilPada,
  statistik,
  levelAwal = "semua",
  waktuAwal = 3,
}: {
  berita: BeritaIsu[];
  sumberAktif: SumberInfo[];
  diambilPada: string;
  statistik?: { sebelumDedupe: number; duplikatDibuang: number };
  levelAwal?: FilterLevel;
  waktuAwal?: FilterWaktu;
}) {
  const [level, setLevel] = useState<FilterLevel>(levelAwal);
  const [waktu, setWaktu] = useState<FilterWaktu>(waktuAwal);
  const [tampilan, setTampilan] = useState<Tampilan>("kata");
  const [modeKata, setModeKata] = useState<ModeKata>("jaringan");
  const [ambang, setAmbang] = useState(3);
  const [cari, setCari] = useState("");
  const [gugusTerpilih, setGugusTerpilih] = useState<number | null>(0);
  const [kataTerpilih, setKataTerpilih] = useState<string | null>(null);
  const [pandangan, setPandangan] = useState({ x: 0, y: 0, k: 1 });
  const [geserSimpul, setGeserSimpul] = useState<Map<string, Posisi>>(new Map());
  const seretRef = useRef<
    | { jenis: "pan"; awalX: number; awalY: number; x: number; y: number }
    | { jenis: "simpul"; id: string; dx: number; dy: number; bergerak: boolean }
    | null
  >(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const beritaTerpilih = useMemo(() => {
    const batas = waktu === 0 ? 0 : Date.now() - waktu * 86400000;
    return berita.filter(
      (b) =>
        (level === "semua" || b.level === level) &&
        new Date(b.tanggal).getTime() >= batas
    );
  }, [berita, level, waktu]);

  const hasilGugus = useMemo(() => bangunGugus(beritaTerpilih), [beritaTerpilih]);
  const jaringan = useMemo(
    () => bangunJaringan(beritaTerpilih, ambang, { maksSimpul: 80 }),
    [beritaTerpilih, ambang]
  );

  useEffect(() => {
    setGugusTerpilih(0);
    setKataTerpilih(null);
    setPandangan({ x: 0, y: 0, k: 1 });
    setGeserSimpul(new Map());
  }, [level, waktu]);

  const sumberPadaSaringan = useMemo(() => {
    const hitung = new Map<string, number>();
    for (const b of beritaTerpilih) hitung.set(b.sumber, (hitung.get(b.sumber) ?? 0) + 1);
    return sumberAktif
      .map((s) => ({ ...s, padaSaringan: hitung.get(s.nama) ?? 0 }))
      .sort((a, b) => a.tingkat - b.tingkat || b.padaSaringan - a.padaSaringan);
  }, [beritaTerpilih, sumberAktif]);
  const jumlahSumberAktif = sumberPadaSaringan.filter((s) => s.padaSaringan > 0).length;

  const tanggalBerita = beritaTerpilih.map((b) => b.tanggal).sort();
  const rentangSaringan =
    tanggalBerita.length > 0
      ? formatRentang(tanggalBerita[0], tanggalBerita[tanggalBerita.length - 1])
      : "-";
  const waktuAmbil = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(diambilPada));

  const maksGugus = Math.max(...hasilGugus.gugus.map((g) => g.jumlahBerita), 1);
  const radiusGugus = (n: number) => 40 + 52 * Math.sqrt(n / maksGugus);
  const posisiGugus = useMemo(
    () => tataLetakGugus(hasilGugus.gugus, radiusGugus),
    // radiusGugus bergantung pada maksGugus yang berasal dari gugus itu sendiri
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hasilGugus]
  );
  const gugusAktif =
    hasilGugus.gugus.find((g) => g.id === gugusTerpilih) ?? hasilGugus.gugus[0] ?? null;

  const posisiDasar = useMemo(
    () => tataLetakKata(jaringan.simpul, jaringan.garis),
    [jaringan]
  );
  const posisiKata = useMemo(() => {
    if (geserSimpul.size === 0) return posisiDasar;
    const gabung = new Map(posisiDasar);
    geserSimpul.forEach((p, id) => gabung.set(id, p));
    return gabung;
  }, [posisiDasar, geserSimpul]);

  const keKoordinatSvg = (e: React.PointerEvent) => {
    const kotak = svgRef.current?.getBoundingClientRect();
    if (!kotak) return { x: 0, y: 0 };
    return {
      x: ((e.clientX - kotak.left) / kotak.width) * LEBAR,
      y: ((e.clientY - kotak.top) / kotak.height) * TINGGI,
    };
  };
  const zoomKe = (faktor: number) =>
    setPandangan((v) => {
      const k = Math.min(3.5, Math.max(0.55, v.k * faktor));
      const cx = LEBAR / 2;
      const cy = TINGGI / 2;
      return { k, x: cx - ((cx - v.x) / v.k) * k, y: cy - ((cy - v.y) / v.k) * k };
    });
  const maksFreq = Math.max(...jaringan.simpul.map((s) => s.frekuensi), 1);
  const maksBobot = Math.max(...jaringan.simpul.map((s) => s.bobot), 1);
  const radiusKata = (bobot: number) => 5 + 17 * Math.sqrt(bobot / maksBobot);
  const maksAsosiasi = Math.max(...jaringan.garis.map((g) => g.asosiasi), 1e-9);
  const waktuMin = Math.min(...jaringan.simpul.map((s) => s.rataWaktu), Date.now());
  const waktuMaks = Math.max(...jaringan.simpul.map((s) => s.rataWaktu), waktuMin + 1);
  const simpulAktif = jaringan.simpul.find((s) => s.id === kataTerpilih) ?? null;
  const cocokCari = useMemo(() => {
    const q = cari.trim().toLowerCase();
    if (!q) return null;
    return new Set(jaringan.simpul.filter((s) => s.label.includes(q)).map((s) => s.id));
  }, [cari, jaringan]);

  const tombolFilter = (aktif: boolean) =>
    `rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
      aktif
        ? "bg-primary-800 text-white shadow"
        : "bg-white text-slate-700 ring-1 ring-primary-100 hover:bg-primary-50"
    }`;

  const daftarJudul = (idxList: number[], maks: number) => (
    <ul className="mt-4 space-y-3">
      {idxList.slice(0, maks).map((idx) => {
        const b = beritaTerpilih[idx];
        if (!b) return null;
        return (
          <li key={b.url} className="border-b border-primary-50 pb-3 last:border-0 last:pb-0">
            <a
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold leading-snug text-slate-800 hover:text-primary-800"
            >
              {b.judul}
            </a>
            <p className="mt-0.5 text-xs text-slate-500">
              {b.sumber} · {b.asal} · tingkat {b.tingkat} ·{" "}
              {LABEL_LEVEL_SINGKAT[b.level]} · {waktuRelatif(b.tanggal)}
            </p>
          </li>
        );
      })}
    </ul>
  );

  const buktiDariBerita = (idxList: number[]) => {
    const perSumber = new Map<string, { tingkat: TingkatSumber; jumlah: number }>();
    const perLevel = new Map<LevelIsu, number>();
    let terawal = "";
    let terbaru = "";
    for (const idx of idxList) {
      const b = beritaTerpilih[idx];
      if (!b) continue;
      const s = perSumber.get(b.sumber) ?? { tingkat: b.tingkat, jumlah: 0 };
      s.jumlah++;
      perSumber.set(b.sumber, s);
      perLevel.set(b.level, (perLevel.get(b.level) ?? 0) + 1);
      if (!terawal || b.tanggal < terawal) terawal = b.tanggal;
      if (!terbaru || b.tanggal > terbaru) terbaru = b.tanggal;
    }
    return {
      sumber: [...perSumber.entries()]
        .map(([nama, v]) => ({ nama, ...v }))
        .sort((a, b) => b.jumlah - a.jumlah),
      level: [...perLevel.entries()]
        .map(([l, jumlah]) => ({ level: l, jumlah }))
        .sort((a, b) => b.jumlah - a.jumlah),
      terawal,
      terbaru,
    };
  };

  const barisBukti = (
    sumber: { nama: string; tingkat: TingkatSumber; jumlah: number }[],
    levelBukti: { level: LevelIsu; jumlah: number }[],
    terawal: string,
    terbaru: string
  ) => (
    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
      <div className="rounded-2xl bg-primary-50 p-3.5">
        <dt className="font-bold text-primary-900">Diberitakan oleh</dt>
        <dd className="mt-1 leading-6 text-slate-700">
          {sumber.map((s) => `${s.nama} (tingkat ${s.tingkat}, ${s.jumlah})`).join(" · ")}
        </dd>
      </div>
      <div className="rounded-2xl bg-primary-50 p-3.5">
        <dt className="font-bold text-primary-900">Level</dt>
        <dd className="mt-1 leading-6 text-slate-700">
          {levelBukti.map((l) => `${LABEL_LEVEL_SINGKAT[l.level]} ${l.jumlah}`).join(" · ")}
        </dd>
      </div>
      <div className="rounded-2xl bg-primary-50 p-3.5">
        <dt className="font-bold text-primary-900">Rentang berita</dt>
        <dd className="mt-1 leading-6 text-slate-700">{formatRentang(terawal, terbaru)}</dd>
      </div>
    </dl>
  );


  return (
    <div>
      {/* Panel bukti data */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { angka: beritaTerpilih.length.toLocaleString("id-ID"), label: "berita dipantau pada saringan ini" },
          { angka: `${jumlahSumberAktif} dari ${sumberAktif.length}`, label: "sumber ikut memberitakan" },
          { angka: `${waktuAmbil} WIB`, label: "pengambilan data terakhir" },
          { angka: waktu === 0 ? "Semua waktu" : `${waktu} hari terakhir`, label: rentangSaringan },
        ].map((k) => (
          <div key={k.label} className="rounded-3xl bg-white p-4 ring-1 ring-primary-100">
            <p className="text-xl font-extrabold text-primary-900 sm:text-2xl">{k.angka}</p>
            <p className="mt-1 text-sm leading-5 text-slate-600">{k.label}</p>
          </div>
        ))}
      </div>

      {statistik && statistik.duplikatDibuang > 0 && (
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Dari {statistik.sebelumDedupe} judul yang masuk,{" "}
          {statistik.duplikatDibuang} judul yang nyaris sama antar-media kami
          hitung satu kali saja, supaya berita yang sama tidak terdengar
          lebih ramai dari kenyataannya.
        </p>
      )}

      {/* Kendali */}
      <div className="mt-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter level dan waktu">
          {(Object.keys(LABEL_LEVEL) as FilterLevel[]).map((l) => (
            <button key={l} type="button" className={tombolFilter(level === l)} onClick={() => setLevel(l)}>
              {LABEL_LEVEL[l]}
            </button>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-primary-100 sm:block" />
          {([1, 3, 7, 0] as FilterWaktu[]).map((w) => (
            <button key={w} type="button" className={tombolFilter(waktu === w)} onClick={() => setWaktu(w)}>
              {w === 0 ? "Semua" : `${w} hari`}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pilihan tampilan">
          <button type="button" className={tombolFilter(tampilan === "isu")} onClick={() => setTampilan("isu")}>
            Isu utama
          </button>
          <button type="button" className={tombolFilter(tampilan === "kata")} onClick={() => setTampilan("kata")}>
            Peta kata kunci
          </button>
          {tampilan === "kata" && (
            <>
              <span className="mx-1 hidden h-5 w-px bg-primary-100 sm:block" />
              {(
                [
                  ["jaringan", "Network"],
                  ["overlay", "Overlay waktu"],
                  ["kepadatan", "Density"],
                ] as [ModeKata, string][]
              ).map(([m, label]) => (
                <button key={m} type="button" className={tombolFilter(modeKata === m)} onClick={() => setModeKata(m)}>
                  {label}
                </button>
              ))}
              <label className="ml-1 flex items-center gap-2 text-sm text-slate-600">
                Muncul minimal
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={ambang}
                  onChange={(e) => setAmbang(Number(e.target.value))}
                  className="w-24 accent-[#194350]"
                  aria-label="Ambang minimum kemunculan kata kunci"
                />
                <span className="font-bold text-primary-900">{ambang}×</span>
              </label>
              <input
                type="search"
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                placeholder="Cari kata kunci…"
                className="min-w-40 flex-1 rounded-full bg-white px-4 py-1.5 text-sm ring-1 ring-primary-100 outline-none focus:ring-2 focus:ring-primary-600 sm:max-w-56"
                aria-label="Cari kata kunci pada peta"
              />
            </>
          )}
        </div>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          {tampilan === "isu"
            ? "Setiap lingkaran adalah satu gugus isu yang sedang ramai diberitakan; semakin besar lingkarannya, semakin banyak beritanya. Ketuk satu lingkaran untuk melihat kata penyusunnya, sumbernya, dan judul berita aslinya."
            : `Dari ${hasilGugus.totalKataKunci.toLocaleString("id-ID")} kata kunci yang ditemukan, yang ditampilkan ${jaringan.simpul.length} kata teratas dengan ${jaringan.garis.length} garis keterkaitan. Garis berarti dua kata sering muncul dalam berita yang sama.`}
        </p>
      </div>

      {tampilan === "isu" ? (
        <>
          {/* Peta gugus isu */}
          <div className="mt-4 overflow-hidden rounded-3xl bg-white ring-1 ring-primary-100">
            {hasilGugus.gugus.length === 0 ? (
              <p className="p-8 text-center text-slate-600">
                Belum ada isu yang cukup ramai pada saringan ini. Lebarkan rentang waktunya.
              </p>
            ) : (
              <svg
                viewBox={`0 0 ${LEBAR} ${TINGGI}`}
                className="block h-auto w-full select-none"
                role="img"
                aria-label="Peta gugus isu utama dari berita terkini"
              >
                {hasilGugus.garis.map((g) => {
                  const a = posisiGugus[g.a];
                  const b = posisiGugus[g.b];
                  if (!a || !b) return null;
                  return (
                    <line
                      key={`${g.a}-${g.b}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="#b9cdd2"
                      strokeWidth={1.5 + Math.min(g.beritaBersama, 12) * 0.35}
                      opacity={0.65}
                    />
                  );
                })}
                {hasilGugus.gugus.map((g, i) => {
                  const p = posisiGugus[i];
                  const r = radiusGugus(g.jumlahBerita);
                  const aktif = gugusAktif?.id === g.id;
                  const baris = barisNama(g.nama, r >= 78 ? 14 : r >= 60 ? 11 : 10);
                  const ukuranHuruf = r >= 78 ? 17.5 : r >= 60 ? 15 : 13;
                  return (
                    <g
                      key={g.id}
                      className="cursor-pointer"
                      opacity={gugusAktif && !aktif ? 0.82 : 1}
                      onClick={() => setGugusTerpilih(g.id)}
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={r}
                        fill={WARNA[g.id % WARNA.length]}
                        fillOpacity={aktif ? 0.96 : 0.86}
                        stroke={aktif ? "#d4a93a" : "#ffffff"}
                        strokeWidth={aktif ? 4 : 2}
                      />
                      <text
                        x={p.x}
                        y={p.y - (baris.length - 1) * (ukuranHuruf * 0.62) - 8}
                        textAnchor="middle"
                        fontSize={ukuranHuruf}
                        fontWeight={800}
                        fill="#ffffff"
                        className="pointer-events-none"
                      >
                        {baris.map((b, bi) => (
                          <tspan key={bi} x={p.x} dy={bi === 0 ? 0 : ukuranHuruf * 1.18}>
                            {b}
                          </tspan>
                        ))}
                      </text>
                      <text
                        x={p.x}
                        y={p.y + (baris.length - 1) * (ukuranHuruf * 0.62) + 20}
                        textAnchor="middle"
                        fontSize={13.5}
                        fontWeight={700}
                        fill="#ffffff"
                        opacity={0.92}
                        className="pointer-events-none"
                      >
                        {g.jumlahBerita} berita
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* Daftar isu utama + rincian */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h3 className="text-lg font-bold text-primary-900">Isu utama saat ini</h3>
              <ol className="mt-3 space-y-2">
                {hasilGugus.gugus.map((g, i) => (
                  <li key={g.id}>
                    <button
                      type="button"
                      onClick={() => setGugusTerpilih(g.id)}
                      className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                        gugusAktif?.id === g.id
                          ? "bg-primary-800 text-white shadow"
                          : "bg-white ring-1 ring-primary-100 hover:bg-primary-50"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-6 shrink-0 font-bold opacity-60">{i + 1}.</span>
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white/70"
                          style={{ background: WARNA[g.id % WARNA.length] }}
                        />
                        <span className="flex-1 font-bold leading-snug">{g.nama}</span>
                        <span className="shrink-0 font-extrabold">{g.jumlahBerita} berita</span>
                      </span>
                      <span
                        className={`mt-1 block pl-9 text-xs leading-5 ${
                          gugusAktif?.id === g.id ? "text-primary-100" : "text-slate-500"
                        }`}
                      >
                        {g.sumber.length} sumber: {g.sumber.slice(0, 3).map((s) => s.nama).join(", ")}
                        {g.sumber.length > 3 ? ", …" : ""} ·{" "}
                        {g.level.map((l) => LABEL_LEVEL_SINGKAT[l.level]).join(" + ")}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              {gugusAktif && (
                <div className="rounded-3xl bg-white p-5 ring-1 ring-primary-100">
                  <h3 className="text-xl font-extrabold text-primary-900">
                    {gugusAktif.nama}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {gugusAktif.jumlahBerita} berita dari {gugusAktif.sumber.length} sumber
                    pada saringan ini.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {gugusAktif.kataPenyusun.map((k) => (
                      <span
                        key={k.label}
                        className="rounded-full bg-gold-50 px-3 py-1 text-sm font-semibold text-slate-700 ring-1 ring-gold-200"
                      >
                        {k.label} · {k.frekuensi}×
                      </span>
                    ))}
                  </div>
                  {barisBukti(gugusAktif.sumber, gugusAktif.level, gugusAktif.terawal, gugusAktif.terbaru)}
                  <h4 className="mt-5 font-bold text-primary-900">Contoh judul beritanya</h4>
                  {daftarJudul(gugusAktif.beritaIdx, 6)}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Peta kata kunci */}
          <div className="relative mt-4 overflow-hidden rounded-3xl bg-white ring-1 ring-primary-100">
            {jaringan.simpul.length > 0 && (
              <div className="absolute right-3 top-3 z-10 flex gap-1.5">
                <button type="button" aria-label="Perbesar peta" onClick={() => zoomKe(1.25)} className="h-9 w-9 rounded-full bg-white text-lg font-bold text-primary-900 shadow ring-1 ring-primary-100">+</button>
                <button type="button" aria-label="Perkecil peta" onClick={() => zoomKe(0.8)} className="h-9 w-9 rounded-full bg-white text-lg font-bold text-primary-900 shadow ring-1 ring-primary-100">−</button>
                <button type="button" aria-label="Atur ulang pandangan peta" onClick={() => { setPandangan({ x: 0, y: 0, k: 1 }); setGeserSimpul(new Map()); }} className="h-9 rounded-full bg-white px-3 text-sm font-bold text-primary-900 shadow ring-1 ring-primary-100">Atur ulang</button>
              </div>
            )}
            {jaringan.simpul.length === 0 ? (
              <p className="p-8 text-center text-slate-600">
                Belum ada kata kunci yang muncul minimal {ambang} kali pada saringan ini.
                Turunkan ambangnya atau lebarkan rentang waktunya.
              </p>
            ) : (
              <svg
                ref={svgRef}
                viewBox={`0 0 ${LEBAR} ${TINGGI}`}
                className="block h-auto w-full touch-none select-none"
                role="img"
                aria-label="Peta jaringan kata kunci isu dari berita terkini. Seret latar untuk menggeser, roda tetikus atau tombol untuk zoom, seret lingkaran untuk memindahkannya."
                onWheel={(e) => zoomKe(e.deltaY < 0 ? 1.12 : 0.89)}
                onPointerDown={(e) => {
                  const titik = keKoordinatSvg(e);
                  seretRef.current = { jenis: "pan", awalX: titik.x, awalY: titik.y, x: pandangan.x, y: pandangan.y };
                  (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const seret = seretRef.current;
                  if (!seret) return;
                  const titik = keKoordinatSvg(e);
                  if (seret.jenis === "pan") {
                    setPandangan((v) => ({ ...v, x: seret.x + (titik.x - seret.awalX), y: seret.y + (titik.y - seret.awalY) }));
                  } else {
                    seret.bergerak = true;
                    const x = (titik.x - pandangan.x) / pandangan.k - seret.dx;
                    const y = (titik.y - pandangan.y) / pandangan.k - seret.dy;
                    setGeserSimpul((lama) => new Map(lama).set(seret.id, { x, y }));
                  }
                }}
                onPointerUp={() => { seretRef.current = null; }}
                onPointerCancel={() => { seretRef.current = null; }}
              >
                <g transform={`translate(${pandangan.x} ${pandangan.y}) scale(${pandangan.k})`}>
                <defs>
                  <filter id="kabur-kepadatan" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="26" />
                  </filter>
                </defs>
                {modeKata === "kepadatan" &&
                  jaringan.simpul.map((s) => {
                    const p = posisiKata.get(s.id)!;
                    const t = s.frekuensi / maksFreq;
                    return (
                      <circle
                        key={`dens-${s.id}`}
                        cx={p.x}
                        cy={p.y}
                        r={40 + 72 * Math.sqrt(t)}
                        fill={warnaOverlay(t)}
                        opacity={0.3 + 0.4 * t}
                        filter="url(#kabur-kepadatan)"
                      />
                    );
                  })}
                {modeKata !== "kepadatan" &&
                  jaringan.garis.map((g) => {
                    const a = posisiKata.get(g.a)!;
                    const b = posisiKata.get(g.b)!;
                    const sorot = !kataTerpilih || g.a === kataTerpilih || g.b === kataTerpilih;
                    return (
                      <line
                        key={`${g.a}|${g.b}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={sorot ? "#7d9aa3" : "#d7e3e6"}
                        strokeWidth={0.8 + 3.6 * Math.sqrt(g.asosiasi / maksAsosiasi)}
                        opacity={sorot ? 0.55 : 0.22}
                      />
                    );
                  })}
                {jaringan.simpul.map((s) => {
                  const p = posisiKata.get(s.id)!;
                  const r = radiusKata(s.bobot);
                  const redup = cocokCari !== null && !cocokCari.has(s.id);
                  const warna =
                    modeKata === "overlay"
                      ? warnaOverlay((s.rataWaktu - waktuMin) / (waktuMaks - waktuMin))
                      : WARNA[s.klaster % WARNA.length];
                  return (
                    <g
                      key={s.id}
                      opacity={redup ? 0.15 : 1}
                      className="cursor-grab active:cursor-grabbing"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        const titik = keKoordinatSvg(e);
                        seretRef.current = {
                          jenis: "simpul",
                          id: s.id,
                          dx: (titik.x - pandangan.x) / pandangan.k - p.x,
                          dy: (titik.y - pandangan.y) / pandangan.k - p.y,
                          bergerak: false,
                        };
                        svgRef.current?.setPointerCapture(e.pointerId);
                      }}
                      onClick={() => setKataTerpilih(kataTerpilih === s.id ? null : s.id)}
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={modeKata === "kepadatan" ? Math.max(3.5, r * 0.45) : r}
                        fill={warna}
                        fillOpacity={0.9}
                        stroke={kataTerpilih === s.id ? "#194350" : "#ffffff"}
                        strokeWidth={kataTerpilih === s.id ? 3 : 1.4}
                      />
                      <text
                        x={p.x}
                        y={p.y - r - 4}
                        textAnchor="middle"
                        fontSize={10.5 + 5.5 * Math.sqrt(s.frekuensi / maksFreq)}
                        fontWeight={s.frekuensi >= maksFreq * 0.35 ? 800 : 650}
                        fill="#22303a"
                        stroke="#ffffff"
                        strokeWidth={3.5}
                        paintOrder="stroke"
                        className="pointer-events-none"
                      >
                        {s.label}
                      </text>
                    </g>
                  );
                })}
                </g>
              </svg>
            )}
            {modeKata === "overlay" && (
              <div className="flex items-center gap-2 px-4 pb-3 text-xs text-slate-600">
                <span>Lebih tua</span>
                <span
                  className="h-2.5 flex-1 rounded-full"
                  style={{ background: "linear-gradient(90deg,#3b5bdb,#2f9e8f,#94b83c,#e3b505,#c0392b)" }}
                />
                <span>Lebih baru</span>
              </div>
            )}
            {modeKata === "kepadatan" && (
              <p className="px-4 pb-3 text-xs text-slate-600">
                Warna panas menunjukkan wilayah peta yang padat kata kunci berbobot besar.
              </p>
            )}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h3 className="text-lg font-bold text-primary-900">Kata kunci teratas</h3>
              <ol className="mt-3 space-y-1.5">
                {[...jaringan.simpul]
                  .sort((a, b) => b.frekuensi - a.frekuensi)
                  .slice(0, 15)
                  .map((s, i) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => setKataTerpilih(kataTerpilih === s.id ? null : s.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition ${
                          kataTerpilih === s.id
                            ? "bg-primary-800 font-bold text-white"
                            : "bg-white ring-1 ring-primary-100 hover:bg-primary-50"
                        }`}
                      >
                        <span className="w-6 shrink-0 opacity-60">{i + 1}.</span>
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ background: WARNA[s.klaster % WARNA.length] }}
                        />
                        <span className="flex-1">{s.label}</span>
                        <span className={kataTerpilih === s.id ? "text-primary-100" : "text-slate-500"}>
                          {s.frekuensi} berita
                        </span>
                      </button>
                    </li>
                  ))}
              </ol>
            </div>
            <div>
              {simpulAktif ? (
                <div className="rounded-3xl bg-white p-5 ring-1 ring-primary-100">
                  <h3 className="text-xl font-extrabold text-primary-900">
                    “{simpulAktif.label}” — {simpulAktif.frekuensi} berita
                  </h3>
                  {(() => {
                    const bukti = buktiDariBerita(simpulAktif.beritaIdx);
                    return barisBukti(bukti.sumber, bukti.level, bukti.terawal, bukti.terbaru);
                  })()}
                  {(() => {
                    const terkait = jaringan.garis
                      .filter((g) => g.a === simpulAktif.id || g.b === simpulAktif.id)
                      .sort((a, b) => b.asosiasi - a.asosiasi)
                      .slice(0, 8)
                      .map((g) => (g.a === simpulAktif.id ? g.b : g.a));
                    return terkait.length > 0 ? (
                      <>
                        <h4 className="mt-5 font-bold text-primary-900">Kata terkait tererat</h4>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {terkait.map((k) => (
                            <button
                              key={k}
                              type="button"
                              onClick={() => setKataTerpilih(k)}
                              className="rounded-full bg-gold-50 px-3 py-1 text-sm font-semibold text-slate-700 ring-1 ring-gold-200 hover:bg-gold-100"
                            >
                              {k}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : null;
                  })()}
                  <h4 className="mt-5 font-bold text-primary-900">Judul beritanya</h4>
                  {daftarJudul(simpulAktif.beritaIdx, 12)}
                </div>
              ) : (
                <div className="rounded-3xl bg-white p-5 text-slate-600 ring-1 ring-primary-100">
                  <h3 className="text-lg font-bold text-primary-900">Belum ada kata yang dipilih</h3>
                  <p className="mt-2 leading-7">
                    Ketuk satu lingkaran atau satu kata pada daftar untuk melihat bukti
                    beritanya: berapa banyak, dari sumber mana saja, dan judul aslinya.
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}


      {/* Tabel sumber pada saringan aktif */}
      <div className="mt-10">
        <h3 className="text-lg font-bold text-primary-900">
          Sumber yang dipantau pada saringan ini
        </h3>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
          Tingkat 1 kantor berita atau sumber resmi, tingkat 2 media bereputasi, tingkat 3
          media regional. Angka menunjukkan berita dari sumber itu yang masuk saringan aktif.
        </p>
        <div className="mt-3 overflow-x-auto rounded-2xl bg-white ring-1 ring-primary-100">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-primary-100 text-primary-900">
                <th className="px-4 py-3 font-bold">Sumber</th>
                <th className="px-4 py-3 font-bold">Asal</th>
                <th className="px-4 py-3 font-bold">Level</th>
                <th className="px-4 py-3 font-bold">Tingkat</th>
                <th className="px-4 py-3 text-right font-bold">Berita pada saringan</th>
              </tr>
            </thead>
            <tbody>
              {sumberPadaSaringan.map((s) => (
                <tr
                  key={s.nama}
                  className={`border-b border-primary-50 last:border-0 ${
                    s.padaSaringan === 0 ? "text-slate-400" : ""
                  }`}
                >
                  <td className="px-4 py-2.5 font-semibold">{s.nama}</td>
                  <td className="px-4 py-2.5">{s.asal}</td>
                  <td className="px-4 py-2.5">{LABEL_LEVEL_SINGKAT[s.level]}</td>
                  <td className="px-4 py-2.5">
                    {s.tingkat} — {LABEL_TINGKAT[s.tingkat]}
                  </td>
                  <td className="px-4 py-2.5 text-right font-bold">{s.padaSaringan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

