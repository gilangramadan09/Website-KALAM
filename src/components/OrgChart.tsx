import type { ReactNode } from "react";
import type { Departemen, NodeJabatan } from "@/lib/types";

interface OrgChartProps {
  ketuaUmum: NodeJabatan;
  sekretarisJenderal: NodeJabatan;
  bendaharaUmum: NodeJabatan;
  ketuaAnNisa: NodeJabatan;
  departemenRijal: readonly Departemen[];
  departemenNisa: readonly Departemen[];
}

// Kotak jabatan
function Kotak({ node, utama = false }: { node: NodeJabatan; utama?: boolean }) {
  const gaya = utama
    ? "border-gold-400 bg-primary-800 text-white shadow-lg shadow-primary-950/30"
    : "border-primary-200 bg-white text-primary-900 shadow-sm";
  return (
    <div className={`rounded-2xl border-2 px-4 py-3.5 text-center ${gaya}`}>
      <p className="text-base font-extrabold tracking-tight">{node.jabatan}</p>
      {node.nama && <p className="mt-0.5 text-sm font-medium">{node.nama}</p>}
      {node.periode && <p className="text-xs opacity-80">Periode {node.periode}</p>}
    </div>
  );
}

// Kelompok tiga departemen (DKK, DIK, DPP) untuk satu jalur
function GrupDepartemen({
  judul,
  keterangan,
  jenis,
  departemen,
}: {
  judul: string;
  keterangan: string;
  jenis: "rijal" | "nisa";
  departemen: readonly Departemen[];
}) {
  const bingkai = jenis === "rijal" ? "border-primary-300 bg-primary-50" : "border-gold-300 bg-gold-50";
  const chip = jenis === "rijal" ? "bg-primary-700 text-white" : "bg-gold-600 text-white";
  return (
    <div className={`rounded-2xl border-2 border-dashed p-4 shadow-sm ${bingkai}`}>
      <p className="text-center text-sm font-extrabold tracking-tight text-primary-900">{judul}</p>
      <p className="mb-3 text-center text-xs text-slate-600">{keterangan}</p>
      <ul className="grid grid-cols-3 gap-2">
        {departemen.map((d) => (
          <li key={d.singkatan} className={`rounded-xl px-2 py-2.5 text-center shadow-sm ${chip}`}>
            <p className="text-sm font-bold leading-tight">{d.label}</p>
            {d.kepala && <p className="mt-0.5 text-[11px] font-medium leading-tight opacity-90">{d.kepala}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

type Posisi = "pertama" | "tengah" | "terakhir";

const garisMendatar: Record<Posisi, string> = {
  pertama: "left-1/2 right-0",
  tengah: "left-0 right-0",
  terakhir: "left-0 right-1/2",
};

// Satu cabang di bawah Ketua Umum. HP: daftar vertikal bergaris kiri. Layar lebar: 4 kolom.
function Cabang({ posisi, children }: { posisi: Posisi; children: ReactNode }) {
  const terakhir = posisi === "terakhir";
  return (
    <li className="relative pb-4 last:pb-0 lg:px-2 lg:pb-0">
      {/* garis untuk HP */}
      <span
        aria-hidden="true"
        className={`absolute -left-6 top-0 w-0.5 bg-gold-400 lg:hidden ${terakhir ? "h-6" : "h-full"}`}
      />
      <span aria-hidden="true" className="absolute -left-6 top-6 h-0.5 w-6 bg-gold-400 lg:hidden" />
      {/* garis untuk layar lebar */}
      <span
        aria-hidden="true"
        className="absolute -top-8 left-1/2 hidden h-8 w-0.5 -translate-x-1/2 bg-gold-400 lg:block"
      />
      <span
        aria-hidden="true"
        className={`absolute -top-8 hidden h-0.5 bg-gold-400 lg:block ${garisMendatar[posisi]}`}
      />
      {children}
    </li>
  );
}

export default function OrgChart({
  ketuaUmum,
  sekretarisJenderal,
  bendaharaUmum,
  ketuaAnNisa,
  departemenRijal,
  departemenNisa,
}: OrgChartProps) {
  return (
    <div role="group" aria-label="Bagan struktur organisasi LDK KALAM UPI">
      {/* Paling atas */}
      <div className="max-w-sm lg:mx-auto">
        <Kotak node={ketuaUmum} utama />
      </div>
      <div aria-hidden="true" className="ml-6 h-6 w-0.5 bg-gold-400 lg:mx-auto lg:h-8" />

      {/* Sejajar di bawah Ketua Umum */}
      <ul className="ml-6 pl-6 lg:ml-0 lg:grid lg:grid-cols-4 lg:items-start lg:pl-0 lg:pt-8">
        <Cabang posisi="pertama">
          <Kotak node={sekretarisJenderal} />
        </Cabang>

        <Cabang posisi="tengah">
          <Kotak node={bendaharaUmum} />
        </Cabang>

        <Cabang posisi="tengah">
          <GrupDepartemen
            judul="DKK / DIK / DPP (Ikhwan)"
            keterangan="Jalur Rijal. Dibawahi langsung Ketua Umum."
            jenis="rijal"
            departemen={departemenRijal}
          />
        </Cabang>

        <Cabang posisi="terakhir">
          <Kotak node={ketuaAnNisa} />
          <div aria-hidden="true" className="ml-6 h-4 w-0.5 bg-gold-400 lg:mx-auto" />
          <GrupDepartemen
            judul="DKK / DIK / DPP (Akhwat)"
            keterangan="Jalur Nisa. Dibawahi langsung Ketua Divisi An-Nisa."
            jenis="nisa"
            departemen={departemenNisa}
          />
        </Cabang>
      </ul>
    </div>
  );
}
