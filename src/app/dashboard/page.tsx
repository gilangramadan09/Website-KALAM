import type { Metadata } from "next";
import Card from "@/components/Card";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import StatCard from "@/components/StatCard";
import { agenda, dashboard, pengumuman } from "@/data/dashboard";
import { formatTanggal, hariIniWIB } from "@/lib/format";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Ringkasan publik LDK KALAM UPI: angka, agenda terdekat, dan pengumuman.",
};

// Halaman tetap statis. Vercel menyegarkannya otomatis tiap 1 jam,
// agar daftar "agenda terdekat" ikut bergeser seiring waktu.
export const revalidate = 3600;

export default function Dashboard() {
  const hariIni = hariIniWIB();
  const agendaTerdekat = agenda
    .filter((a) => a.tanggal >= hariIni)
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .slice(0, 5);
  const daftarPengumuman = [...pengumuman].sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  return (
    <>
      <PageHeader
        judul="Dashboard"
        subjudul="Ringkasan publik untuk anggota. Halaman ini tidak memuat data pribadi."
      />

      <Section judul="Angka Ringkas" nada="krem">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard nilai={dashboard.totalAnggota} label="Total Anggota" />
          <StatCard nilai={dashboard.jumlahDepartemen} label="Departemen" keterangan="DKK, DIK, DPP" />
          <StatCard nilai={dashboard.jumlahKegiatanRutinan} label="Kegiatan Rutinan" />
          <StatCard nilai={dashboard.jumlahProgramBesar} label="Program Besar" />
        </div>
      </Section>

      <Section judul="Agenda Terdekat">
        {agendaTerdekat.length > 0 ? (
          <ul className="space-y-3">
            {agendaTerdekat.map((a) => (
              <li key={a.id}>
                <Card className="flex flex-col gap-1 border-l-4 border-l-gold-400 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-primary-900">{a.judul}</h3>
                    <p className="text-sm text-slate-600">{a.tempat}</p>
                  </div>
                  <p className="text-base font-semibold text-primary-800 sm:text-right">
                    {formatTanggal(a.tanggal)}
                    <span className="block text-sm font-normal text-slate-500">{a.waktu}</span>
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-primary-200 bg-krem p-8 text-center text-slate-600">
            Belum ada agenda terdekat.
          </p>
        )}
      </Section>

      <Section judul="Pengumuman" nada="krem">
        <ul className="grid gap-4 md:grid-cols-2">
          {daftarPengumuman.map((p) => (
            <li key={p.id}>
              <Card className="h-full">
                <p className="text-sm font-semibold text-gold-600">{formatTanggal(p.tanggal)}</p>
                <h3 className="mt-1 font-serif text-lg font-bold text-primary-900">{p.judul}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600">{p.isi}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
