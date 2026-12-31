import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PetaIsu from "@/components/PetaIsu";
import Section from "@/components/Section";
import { ambilDataPetaIsu } from "@/lib/peta-isu";

export const metadata: Metadata = {
  title: "Peta Isu",
  description:
    "Peta jaringan kata kunci isu yang sedang berkembang di Jawa Barat, Indonesia, dan dunia, dipantau langsung dari berita sumber kredibel oleh LDK KALAM UPI.",
  openGraph: {
    title: "Peta Isu | LDK KALAM UPI",
    description:
      "Isu regional, nasional, dan global dipetakan seperti VOSviewer, langsung dari berita sumber kredibel dan diperbarui tiap 30 menit.",
    url: "https://website-kalam.vercel.app/peta-isu",
    siteName: "LDK KALAM UPI",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peta Isu | LDK KALAM UPI",
    description:
      "Isu regional, nasional, dan global dipetakan seperti VOSviewer, langsung dari berita sumber kredibel.",
  },
};

// Berita diambil ulang paling lambat tiap 30 menit.
export const revalidate = 1800;

export default async function PetaIsuPage() {
  const { berita, sumberAktif, diambilPada } = await ambilDataPetaIsu();

  return (
    <>
      <PageHeader
        judul="Peta Isu"
        subjudul="Membaca arah zaman bersama. Kata kunci dari berita Jawa Barat, Indonesia, dan dunia dipetakan seperti VOSviewer: lingkaran besar berarti sering diberitakan, garis berarti sering muncul bersama, warna berarti satu klaster isu."
      />
      <Section nada="krem">
        {berita.length === 0 ? (
          <p className="rounded-3xl bg-white p-6 text-slate-600 ring-1 ring-primary-100">
            Sumber berita sedang tidak terjangkau. Peta akan terisi lagi pada pengambilan
            berikutnya, silakan kembali beberapa saat lagi.
          </p>
        ) : (
          <PetaIsu berita={berita} sumberAktif={sumberAktif} diambilPada={diambilPada} />
        )}

        <div className="mx-auto mt-12 max-w-3xl space-y-6 leading-7 text-slate-700">
          <div>
            <h2 className="text-2xl">Catatan redaksi</h2>
            <p className="mt-3">
              Peta ini menunjukkan keramaian pemberitaan pada sumber yang kami pantau,
              bukan ukuran kepentingan yang mutlak dan bukan sikap resmi KALAM atas suatu
              isu. Judul yang tampil adalah kutipan dari sumbernya. Sikap dan tafsir kami
              tuangkan lewat kajian dan tulisan opini, setelah dibaca, diverifikasi, dan
              didiskusikan bersama.
            </p>
          </div>

          <details className="rounded-2xl bg-white p-5 ring-1 ring-primary-100">
            <summary className="cursor-pointer font-bold text-primary-900">
              Metode dan batasannya
            </summary>
            <div className="mt-3 space-y-3 text-[15px] leading-7">
              <p>
                Berita diambil langsung dari umpan RSS publik dan data terbuka resmi,
                diperbarui paling lambat tiap 30 menit. Kata kunci diekstrak dari judul
                dan ringkasan berita: kata bermakna, frasa dua kata, dan nama tokoh,
                lembaga, atau tempat. Kata yang sering muncul dalam berita yang sama
                dihubungkan dengan garis; ketebalannya memakai normalisasi{" "}
                <em>association strength</em> seperti pada VOSviewer, dan gugus isu
                dihitung dari struktur jaringan itu dengan algoritma{" "}
                <em>label propagation</em>.
              </p>
              <p>
                Ini bukan analisis sentimen dan bukan AI yang menebak makna. Ringkasan RSS
                tidak memuat isi berita selengkapnya, kata bisa terpetakan keliru bila
                muncul dalam konteks berbeda, dan jumlah berita antar-sumber tidak
                seimbang sehingga sumber yang mengirim lebih banyak judul cenderung lebih
                menonjol. Karena itu setiap isu pada halaman ini menampilkan buktinya:
                jumlah berita, nama dan tingkat sumbernya, serta tautan ke berita asli.
              </p>
              <p>
                Beberapa sumber bereputasi lain belum bisa kami ambil langsung dari server
                ini karena umpannya terblokir atau tidak tersedia. Kami memilih tidak
                menggantinya dengan sumber yang tidak jelas asal-usulnya, dan sumber
                regional tingkat 3 diberi label apa adanya.
              </p>
            </div>
          </details>
        </div>
      </Section>
    </>
  );
}
