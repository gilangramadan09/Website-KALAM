import type { Metadata } from "next";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Card from "@/components/Card";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { katalogBuku } from "@/data/buku";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Peminjaman Buku",
  description: "Katalog buku KALAM dan cara meminjam lewat Google Form.",
};

const langkah = [
  { judul: "Lihat katalog", isi: "Cek daftar buku di bawah dan pastikan statusnya Tersedia." },
  { judul: "Klik tombol", isi: "Tekan tombol Pinjam Buku via Google Form." },
  { judul: "Isi Google Form", isi: "Isi data peminjaman dengan lengkap dan benar." },
  { judul: "Ambil buku", isi: "Ambil buku sesuai kesepakatan dengan pengurus." },
];

export default function Peminjaman() {
  // Tombol hanya aktif jika link form sudah diganti dengan URL yang sebenarnya.
  const formSiap = site.formPeminjamanUrl.startsWith("http");

  return (
    <>
      <PageHeader
        judul="Peminjaman Buku"
        subjudul="Pinjam buku koleksi KALAM dengan mengisi Google Form."
      />

      <Section judul="Cara Meminjam" nada="krem">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {langkah.map((l, i) => (
            <li key={l.judul}>
              <Card className="h-full">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-800 font-serif text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold text-primary-900">{l.judul}</h3>
                <p className="mt-1 text-base leading-7 text-slate-600">{l.isi}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section judul="Katalog Buku">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {katalogBuku.map((b) => (
            <li key={b.id}>
              <Card className="flex h-full flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge nada="abu">{b.kategori}</Badge>
                  <Badge nada={b.status === "Tersedia" ? "hijau" : "emas"}>{b.status}</Badge>
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-primary-900">
                  {b.judul}
                </h3>
                <p className="mt-1 text-base text-slate-600">{b.penulis}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section nada="hijau">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-white">Siap meminjam?</h2>
          <p className="mt-3 text-lg text-primary-100">
            Pilih buku yang berstatus Tersedia, lalu isi formulir peminjaman.
          </p>
          <div className="mt-8">
            {formSiap ? (
              <Button href={site.formPeminjamanUrl} eksternal varian="emas" besar className="w-full sm:w-auto">
                Pinjam Buku via Google Form
              </Button>
            ) : (
              <>
                <span
                  aria-disabled="true"
                  className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-primary-700 px-8 py-4 text-lg font-semibold text-primary-300 sm:w-auto"
                >
                  Pinjam Buku via Google Form
                </span>
                <p className="mt-3 text-sm text-gold-200">
                  Link Google Form belum diisi. Ganti nilai formPeminjamanUrl di data/site.ts.
                </p>
              </>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
