import type { Metadata } from "next";
import Button from "@/components/Button";
import Card from "@/components/Card";
import KatalogBuku from "@/components/KatalogBuku";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { semuaBukuPublik } from "@/lib/buku";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Inventaris",
  description: "Katalog buku dan peminjaman koleksi LDK KALAM UPI.",
};

const langkah = [
  { judul: "Lihat katalog", isi: "Cek daftar buku di bawah dan pastikan statusnya Tersedia." },
  { judul: "Klik tombol", isi: "Tekan tombol Pinjam Buku via Google Form." },
  { judul: "Isi Google Form", isi: "Isi data peminjaman dengan lengkap dan benar." },
  { judul: "Ambil buku", isi: "Ambil buku sesuai kesepakatan dengan pengurus." },
];

// Buku baru dari dashboard admin muncul paling lambat 60 detik
// sesudah ditambahkan, tanpa perlu deploy ulang.
export const revalidate = 60;

export default async function Inventaris() {
  const katalogBuku = await semuaBukuPublik();
  // Tombol hanya aktif jika link form sudah diganti dengan URL yang sebenarnya.
  const formSiap = site.formPeminjamanUrl.startsWith("http");

  return (
    <>
      <PageHeader
        judul="Inventaris"
        subjudul="Katalog dan peminjaman koleksi LDK KALAM UPI."
      />

      <Section judul="Katalog Buku">
        <KatalogBuku buku={katalogBuku} />
      </Section>

      <Section judul="Peminjaman Buku" nada="krem">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {langkah.map((l, i) => (
            <li key={l.judul}>
              <Card className="h-full">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-800 font-sans text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-sans text-lg font-bold text-primary-900">{l.judul}</h3>
                <p className="mt-1 text-base leading-7 text-slate-600">{l.isi}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section nada="hijau">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-sans text-3xl font-bold text-white">Siap meminjam?</h2>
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
