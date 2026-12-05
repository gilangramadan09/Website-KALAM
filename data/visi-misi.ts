import type { BlokVisiMisi } from "@/lib/types";

// =====================================================================
// DATA VISI-MISI
// Blok A: jangka panjang (AD/ART). Blok B: tahun berjalan.
// Tahun berikutnya cukup mengganti isi visiMisiTahunIni.
// =====================================================================

export const visiMisiJangkaPanjang: BlokVisiMisi = {
  id: "jangka-panjang",
  label: "Jangka Panjang",
  judul: "Visi-Misi Jangka Panjang (AD/ART)",
  keterangan: "Landasan arah organisasi sebagaimana tercantum dalam AD/ART.",
  visi: {
    rujukan: "Pasal 7",
    butir: [
      "Menjadi LDK Kajian Islam terkemuka se-Bandung Raya dalam upaya mewujudkan perubahan sosial menuju kehidupan yang Islami.",
      "Membangun LDK KALAM UPI menjadi UKM intelektual dan religius yang mengintegrasikan keilmuan dan nilai-nilai Islam dalam kehidupan organisasi dan sosial.",
    ],
  },
  misi: {
    rujukan: "Pasal 8",
    butir: [
      "Mengkaji untuk memahami tsaqofah Islam.",
      "Berkarya melejitkan potensi untuk eksistensi UKM LDK KALAM UPI se-Bandung Raya.",
      "Membina umat menuju masa depan yang Islami.",
      "Membangun jaringan dengan organisasi di lingkungan internal dan/atau eksternal kampus dalam upaya membangun brand equity/image LDK KALAM UPI sebagai UKM kajian Islam terkemuka se-Bandung Raya.",
    ],
  },
};

export const visiMisiTahunIni: BlokVisiMisi = {
  id: "tahun-ini",
  label: "Tahun 2026",
  judul: "Visi-Misi Tahun Ini (2026)",
  keterangan: "Arah kepengurusan LDK KALAM UPI tahun 2026.",
  visi: {
    butir: [
      "Mewujudkan LDK KALAM UPI sebagai UKM yang berfokus pada kajian Keislaman, isu-isu Pendidikan, Pergaulan, dan Politik, yang memberi dampak kepada umat/masyarakat melalui Perubahan Taraf Berpikir.",
    ],
  },
  misi: {
    butir: [
      "Merancang sistem organisasi yang terarah, fokus pada tujuan, dan berada di atas nilai-nilai Islam.",
      "Menjadikan UKM KALAM sebagai wadah pengembangan diri, sekaligus rumah bagi para anggotanya.",
      "Merancang dan menjalankan program kerja yang berfokus pada pencapaian visi.",
      "Menjalankan roda organisasi dengan basis spirit Islam sebagai sarana untuk meraih ridha Allah SWT dan bermanfaat bagi masyarakat/umat.",
    ],
  },
};
