import type { Kegiatan } from "@/lib/types";

// =====================================================================
// DATA BERANDA
// Program Kerja Besar diambil dari data/tentang.ts.
// Deskripsi kegiatan di bawah bersifat sementara. Silakan sesuaikan.
// =====================================================================

// Angka ringkas beranda, ditulis manual di sini.
const totalAnggota = "80+";
const jumlahDepartemen = 3;

export const sekilasProfil = {
  paragraf:
    "LDK KALAM UPI adalah organisasi dakwah kampus berbasis kajian Islam di UPI Kampus Bumi Siliwangi. Dengan anggota lebih dari 80 mahasiswa, KALAM bergerak melalui tiga departemen: DKK, DIK, dan DPP.",
  angka: [
    { nilai: totalAnggota, label: "Anggota" },
    { nilai: String(jumlahDepartemen), label: "Departemen", keterangan: "DKK, DIK, DPP" },
    { nilai: "1998", label: "Berawal sejak" },
  ],
};

// Motto Beranda — kutipan pengantar di atas kartu Visi-Misi (tanpa tanda
// kutip). "sorotan" ditampilkan tebal berwarna emas sebagai klimaks kalimat.
export const mottoBeranda = {
  awal: "Setiap pengemban dakwah Islam harus memiliki kesadaran penuh, keikhlasan semata-mata karena Allah, serta keteguhan prinsip yang tidak pernah goyah dalam menghadapi berbagai rintangan demi ",
  sorotan: "melanjutkan kehidupan Islam",
  akhir: " (Isti'nāf al-Ḥayāh al-Islāmiyyah)",
};

export const kegiatanUtama: Kegiatan[] = [
  {
    nama: "Dirasah Islamiyyah",
    deskripsi:
      "Kajian Islam terjadwal untuk memperdalam tsaqofah Islam yang diisi oleh para akademisi dan intelektual Muslim.",
    foto: "/foto-program/dirasah-islamiyyah.svg",
    fotoPosisi: "center 35%",
    cover: "/foto-program/cover-dirasah-islamiyyah.svg",
  },
  {
    nama: "NGOPI KALAM",
    deskripsi:
      "Forum diskusi santai seputar isu-isu politik, pendidikan, ekonomi, sosial dalam sudut pandang Islam.",
    foto: "/foto-program/ngopi-kalam.svg",
    cover: "/foto-program/cover-ngopi-kalam.svg",
  },
  {
    nama: "KEKALAM",
    deskripsi: "Kelas kajian Islam yang bertujuan menambah tsaqofah anggota melalui diskusi rutin.",
    foto: "/foto-program/kekalam.svg",
    cover: "/foto-program/cover-kekalam.svg",
  },
  {
    nama: "DINAMIKA",
    deskripsi:
      "Forum diskusi intelektual mahasiswa yang membahas tentang masalah-masalah kekinian dalam sudut pandang Islam.",
    foto: "/foto-program/dinamika.svg",
    cover: "/foto-program/cover-dinamika.svg",
  },
  {
    nama: "Re-Divan",
    deskripsi:
      "React With Divan bertujuan untuk mengopinikan Islam kepada mahasiswa dalam bentuk digital maupun diskusi langsung.",
    foto: "/foto-program/re-divan.svg",
    fotoPosisi: "center 40%",
    cover: "/foto-program/cover-re-divan.svg",
  },
  {
    nama: "KARIMAH",
    deskripsi:
      "Kajian rutin muslimah dilaksanakan setiap Jumat siang yang bertujuan untuk meningkatkan wawasan Nisa di LDK KALAM UPI.",
    foto: "/foto-program/karimah.svg",
    cover: "/foto-program/cover-karimah.svg",
  },
  {
    nama: "Dirasah Jama'i",
    deskripsi:
      "Forum untuk mendiskusikan seputar Islam secara luas, problematika yang sedang dihadapi ummat, dan solusinya berbasis Islam.",
    foto: "/foto-program/dirasah-jamai.svg",
    cover: "/foto-program/cover-dirasah-jama-i.svg",
  },
  {
    nama: "FORSIVA",
    deskripsi:
      "Forum Silah Ukhuwah Divisi Annisa yang bertujuan untuk meningkatkan silaturahim antara pengurus dan anggota di divisi Annisa",
    foto: "/foto-program/forsiva.svg",
    cover: "/foto-program/cover-forsiva.svg",
  },
];

// Video pilihan untuk Beranda (bagian "Tentang Kami"). File video di-host di
// Vercel Blob store "kalam-videos" supaya tampil bersih tanpa
// embel-embel kartu Instagram; poster berupa SVG berisi gambar sampul.
export const videoBeranda: { label: string; videoUrl: string; poster: string; instagramUrl: string }[] = [
  {
    label: "Rekap Program Kerja",
    videoUrl: "https://rrluotaytun7lbjo.public.blob.vercel-storage.com/reel-rekap-web.mp4",
    poster: "/poster-rekap.svg",
    instagramUrl: "https://www.instagram.com/reel/DPIwl8ska9O/",
  },
  {
    label: "Rekap Profil LDK KALAM",
    videoUrl: "https://rrluotaytun7lbjo.public.blob.vercel-storage.com/reel-profil-web.mp4",
    poster: "/poster-profil.svg",
    instagramUrl: "https://www.instagram.com/reel/DPIvp9gkYxG/",
  },
];
