import type { Departemen, DetailJabatan } from "@/lib/types";
import { bendaharaUmum, ketuaAnNisa, ketuaUmum, sekretarisJenderal } from "./struktur";

// =====================================================================
// DETAIL JABATAN & DEPARTEMEN (untuk jendela modal di bagan struktur)
// Isi mengikuti AD/ART dan Mekanisme Kerja Organisasi (MKO) BAB II
// "Fungsi dan tanggung jawab personalia". Nama pemegang diambil dari
// data/struktur.ts supaya tidak ada duplikasi nama.
// Pemetaan singkatan (dari inisial di MKO): DKK = Departemen Kajian dan
// Karya; DIK = Departemen Informasi dan Komunikasi; DPP = Departemen
// Pembinaan dan Pengkaderan.
// =====================================================================

export const detailKetuaUmum: DetailJabatan = {
  id: "ketua-umum",
  jabatan: "Ketua Umum",
  pemegang: ketuaUmum.nama ?? null,
  periode: ketuaUmum.periode,
  kelompok: "Pengurus Inti",
  fungsi: "Penanggung jawab tertinggi organisasi, ke dalam dan ke luar.",
  tugas: [
    "Menjadi penanggung jawab tertinggi ke dalam dan ke luar organisasi.",
    "Mengatur dan menentukan kebijakan umum organisasi.",
    "Mengkoordinasikan Ketua Divisi Ar-Rijal dan An-Nisa.",
    "Menyusun kurikulum pengkaderan.",
  ],
  wewenang: [
    "Mewakili para anggota merencanakan, menetapkan, dan mengkoordinasikan kegiatan LDK KALAM UPI.",
    "Memberikan pendapat, usul, dan saran kepada pimpinan universitas, terutama yang berkaitan dengan fungsi dan kebijakan kemahasiswaan.",
    "Melaksanakan hasil-hasil keputusan musyawarah mufakat.",
  ],
  konteks: [
    "Masa jabatan pengurus adalah satu tahun dan dapat dipilih kembali jika diusulkan pada Sidang Umum Majelis Konstitusi (AD Pasal 13).",
    "Pertanggungjawaban Ketua Umum dinilai oleh Sidang Umum Majelis Konstitusi (ART Pasal 7).",
  ],
  bertanggungJawabKepada: "Sidang Umum Majelis Konstitusi",
  dasar: "Mekanisme Kerja Organisasi BAB II; AD Pasal 13 dan 14; ART Pasal 7",
};

export const detailSekretarisJenderal: DetailJabatan = {
  id: "sekretaris-jenderal",
  jabatan: "Sekretaris Jenderal",
  pemegang: sekretarisJenderal.nama ?? null,
  kelompok: "Pengurus Inti",
  fungsi: "Mengelola surat-menyurat dan kesekretariatan organisasi serta membantu Ketua Umum.",
  tugas: [
    "Mengatur aktivitas surat-menyurat organisasi, baik internal maupun eksternal.",
    "Bertanggung jawab mengelola dan mengurus kesekretariatan.",
    "Membantu Ketua Umum dalam menjalankan tugasnya.",
    "Bertanggung jawab kepada Ketua Umum.",
  ],
  bertanggungJawabKepada: "Ketua Umum",
  dasar: "Mekanisme Kerja Organisasi BAB II",
};

export const detailBendaharaUmum: DetailJabatan = {
  id: "bendahara-umum",
  jabatan: "Bendahara Umum",
  pemegang: bendaharaUmum.nama ?? null,
  kelompok: "Pengurus Inti",
  fungsi: "Mengawasi dan mengatur keuangan organisasi sesuai dengan kebijakan Ketua Umum.",
  tugas: [
    "Mengawasi dan mengatur sirkulasi keuangan organisasi sesuai dengan kebijakan Ketua Umum.",
    "Mengatur aktivitas pencarian dana untuk menunjang terpenuhinya kebutuhan dana organisasi.",
    "Mengatur anggaran dana kebutuhan kegiatan organisasi.",
    "Bertanggung jawab kepada Ketua Umum.",
  ],
  konteks: [
    "Keuangan LDK KALAM UPI diperoleh dari sumber yang halal lagi baik: donatur, sponsorship, dan danusan (AD Pasal 17).",
    "Pemasukan dan pengeluaran keuangan dari dan untuk organisasi wajib dipertanggungjawabkan (ART Pasal 13).",
  ],
  bertanggungJawabKepada: "Ketua Umum",
  dasar: "Mekanisme Kerja Organisasi BAB II; AD Pasal 17; ART Pasal 13",
};

export const detailKetuaAnNisa: DetailJabatan = {
  id: "ketua-an-nisa",
  jabatan: "Ketua Divisi An-Nisa",
  pemegang: ketuaAnNisa.nama ?? null,
  kelompok: "Divisi An-Nisa",
  fungsi: "Penanggung jawab Divisi An-Nisa beserta departemen-departemen di bawahnya.",
  tugas: [
    "Menjadi penanggung jawab dalam lingkup kegiatannya masing-masing.",
    "Mengatur dan menentukan hubungan Divisi, baik dalam internal organisasi maupun ke luar organisasi.",
    "Mengkoordinasikan departemen-departemen yang menjadi tanggung jawabnya.",
    "Bertanggung jawab kepada Ketua Umum.",
    "Mengatur aktivitas surat-menyurat Divisi.",
  ],
  konteks: [
    "Membawahi DKK, DIK, dan DPP (Akhwat). Jalur Nisa tidak dikontrol langsung oleh Ketua Umum, melainkan melalui Ketua Divisi An-Nisa.",
  ],
  bertanggungJawabKepada: "Ketua Umum",
  dasar: "Mekanisme Kerja Organisasi BAB II",
};

// Isi tugas departemen sama untuk jalur Rijal dan Nisa (tugasnya per jenis
// departemen, bukan per jalur); yang berbeda hanya pemegang dan jalur
// pertanggungjawaban — diisi oleh detailDepartemenUntuk() di bawah.
const dasarDepartemen = "Mekanisme Kerja Organisasi BAB II";

const detailDepartemenDasar: Record<
  string,
  Omit<DetailJabatan, "pemegang" | "kelompok" | "bertanggungJawabKepada">
> = {
  DKK: {
    id: "dkk",
    jabatan: "DKK",
    namaLengkap: "Departemen Kajian dan Karya",
    fungsi: "Melaksanakan kegiatan pengkajian dan penalaran serta menghasilkan karya tulis dan karya kreatif lainnya.",
    tugas: [
      "Bertanggung jawab melaksanakan semua kegiatan pengkajian dan penalaran.",
      "Melakukan evaluasi proses pelaksanaan kegiatan dan efektivitas pengkajian dan penalaran.",
      "Bertanggung jawab melaksanakan semua proses aktivitas dalam membuat dan menghasilkan karya tulis atau karya kreatif lainnya.",
      "Bertanggung jawab kepada Ketua Divisi.",
    ],
    dasar: dasarDepartemen,
  },
  DIK: {
    id: "dik",
    jabatan: "DIK",
    namaLengkap: "Departemen Informasi dan Komunikasi",
    fungsi: "Menjadi media informasi dan komunikasi utama organisasi serta menyiarkan keutamaan dan keagungan mabda dan syariat Islam.",
    tugas: [
      "Menyiarkan keutamaan dan keagungan mabda dan syariat Islam.",
      "Menjadi media informasi dan komunikasi utama organisasi dalam jaringan maupun luar jaringan.",
      "Melakukan pengelolaan informasi dari dan untuk organisasi.",
      "Bertanggung jawab kepada Ketua Divisi.",
    ],
    dasar: dasarDepartemen,
  },
  DPP: {
    id: "dpp",
    jabatan: "DPP",
    namaLengkap: "Departemen Pembinaan dan Pengkaderan",
    fungsi: "Melaksanakan pola pembinaan dan pengkaderan internal serta menyelenggarakan pelatihan keterampilan penunjang organisasi.",
    tugas: [
      "Bertanggung jawab dalam proses pelaksanaan pola pembinaan dan pengkaderan internal.",
      "Mengontrol dan mengevaluasi proses pelaksanaan pembinaan dan pengkaderan.",
      "Menyelenggarakan pelatihan keterampilan penunjang organisasi.",
      "Bertanggung jawab kepada Ketua Divisi.",
    ],
    dasar: dasarDepartemen,
  },
};

export function detailDepartemenUntuk(jenis: "rijal" | "nisa", d: Departemen): DetailJabatan {
  const dasar = detailDepartemenDasar[d.singkatan];
  return {
    ...dasar,
    id: `${dasar.id}-${jenis}`,
    pemegang: d.kepala ?? null,
    kelompok: jenis === "rijal" ? "Divisi Ar-Rijal" : "Divisi An-Nisa",
    bertanggungJawabKepada: jenis === "rijal" ? "Ketua Umum" : "Ketua Divisi An-Nisa",
  };
}
