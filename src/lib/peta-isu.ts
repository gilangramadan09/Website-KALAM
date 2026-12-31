// =====================================================================
// PETA ISU KALAM — monitoring isu dari berita langsung, dipetakan
// dengan jaringan kata kunci ala VOSviewer.
//
// Metode (jujur dan bisa diperiksa):
// - Judul + ringkasan berita diambil langsung dari RSS publik sumber
//   bertingkat di bawah ini, diperbarui paling lambat tiap 30 menit.
// - Kata kunci diekstrak dari teks berita itu sendiri: kata bermakna,
//   frasa dua kata, dan entitas berhuruf kapital (tokoh, lembaga,
//   tempat). Bukan kamus tema yang ditentukan di muka.
// - Ukuran simpul = frekuensi kemunculan kata kunci dalam berita.
// - Garis = ko-okurensi dua kata kunci dalam berita yang sama;
//   ketebalannya memakai normalisasi association strength ala
//   VOSviewer: ko-okurensi dibagi hasil kali frekuensi keduanya,
//   sehingga kata yang sangat umum tidak menelan semua garis.
// - Klaster dihitung dari struktur jaringan (label propagation),
//   bukan ditentukan manual.
// Bukan analisis sentimen. Frekuensi menunjukkan keramaian
// pemberitaan pada sumber yang dipantau, bukan kepentingan mutlak.
// =====================================================================

export type LevelIsu = "kampus" | "regional" | "nasional" | "global";

/** 1 = kantor berita/resmi, 2 = media bereputasi, 3 = media regional */
export type TingkatSumber = 1 | 2 | 3;

export interface BeritaIsu {
  judul: string;
  ringkasan: string;
  url: string;
  sumber: string;
  tingkat: TingkatSumber;
  level: LevelIsu;
  /** Asal sumber, ditampilkan apa adanya: pihak kampus, mahasiswa, media. */
  asal: string;
  /** ISO string */
  tanggal: string;
}

interface SumberRss {
  nama: string;
  url: string;
  level: LevelIsu;
  tingkat: TingkatSumber;
  maks: number;
  asal: string;
}

// Hanya endpoint yang terverifikasi mengembalikan berita terkini dari
// server ini (diuji 1 Jan 2027). Yang gagal dan karena itu TIDAK
// dipakai: BBC Indonesia, DW Indonesia (403 jaringan), Tempo, RRI,
// Pemprov Jawa Barat, UPI, Pikiran Rakyat (403), Kompas (404 RSS),
// Reuters/AP (koneksi ditutup/403), VOA Indonesia (RSS tanpa item).
// GDELT DOC 2.0 terjangkau lewat HTTP tetapi kena batas laju (429)
// dan domain hasilnya campur tanpa saringan kredibilitas, jadi tidak
// dipakai sebagai sumber utama.
export const SUMBER_RSS: SumberRss[] = [
  // Kampus UPI — pers mahasiswa lewat RSS. Sumber pihak kampus
  // diambil lewat API publik WordPress di SUMBER_WP_KAMPUS di bawah,
  // karena umpan RSS beberapa situs UPI terhalang perlindungan bot.
  // UPI Post belum ditemukan situs/umpan publiknya; akun Instagramnya
  // masuk daftar pantau manual pengurus, tidak diambil otomatis.
  { nama: "LPM Isola Pos", url: "https://isolapos.com/feed/", level: "kampus", tingkat: 2, maks: 10, asal: "Mahasiswa (pers mahasiswa UPI)" },
  // Pers mahasiswa fakultas/prodi dan himpunan yang umpan publiknya
  // terverifikasi dari server ini (1 Jan 2027). Literat (literat.my.id)
  // terputus dari server ini, BEM/DPM REMA dan himpunan lain tidak
  // punya umpan publik yang stabil, jadi tetap pantau manual.
  { nama: "JMPS Pendidikan Sosiologi", url: "https://jmpsupi.blogspot.com/feeds/posts/default?alt=rss&max-results=25", level: "kampus", tingkat: 2, maks: 8, asal: "Mahasiswa (pers mahasiswa prodi)" },
  { nama: "UPP HMCH PPKn", url: "https://upphmch.blogspot.com/feeds/posts/default?alt=rss&max-results=25", level: "kampus", tingkat: 2, maks: 5, asal: "Mahasiswa (pers mahasiswa prodi)" },
  { nama: "HMST UPI Purwakarta", url: "https://www.hmstupi.com/feeds/posts/default?alt=rss&max-results=25", level: "kampus", tingkat: 2, maks: 4, asal: "Mahasiswa (himpunan mahasiswa)" },
  // Regional — Jawa Barat
  { nama: "ANTARA Jawa Barat", url: "https://jabar.antaranews.com/rss/terkini.xml", level: "regional", tingkat: 1, maks: 20, asal: "Kantor berita" },
  { nama: "detikJabar", url: "https://www.detik.com/jabar/berita/rss", level: "regional", tingkat: 3, maks: 25, asal: "Media regional" },
  // Nasional
  { nama: "ANTARA News", url: "https://www.antaranews.com/rss/terkini.xml", level: "nasional", tingkat: 1, maks: 40, asal: "Kantor berita" },
  { nama: "Republika", url: "https://www.republika.co.id/rss", level: "nasional", tingkat: 2, maks: 15, asal: "Media nasional" },
  { nama: "CNN Indonesia", url: "https://www.cnnindonesia.com/nasional/rss", level: "nasional", tingkat: 2, maks: 30, asal: "Media nasional" },
  // Global
  { nama: "ANTARA Dunia", url: "https://www.antaranews.com/rss/dunia.xml", level: "global", tingkat: 1, maks: 20, asal: "Kantor berita" },
  { nama: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", level: "global", tingkat: 2, maks: 25, asal: "Media internasional" },
  { nama: "CNN Indonesia Internasional", url: "https://www.cnnindonesia.com/internasional/rss", level: "global", tingkat: 2, maks: 30, asal: "Media nasional" },
];

export const LABEL_TINGKAT: Record<TingkatSumber, string> = {
  1: "Kantor berita / sumber resmi",
  2: "Media nasional / internasional bereputasi",
  3: "Media regional",
};

function bersihkanTeks(s: string): string {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    // Sebagian umpan (Blogger) mengodekan HTML ringkasannya; uraikan
    // dulu supaya tag dan atributnya ikut terbuang, bukan jadi kata.
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;|&ndash;/g, " ")
    .replace(/&hellip;/g, " ")
    .replace(/&[a-z]+;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/\s+/g, " ")
    .trim();
}

function ambilTag(item: string, tag: string): string {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return m ? bersihkanTeks(m[1]) : "";
}

const UA = "Mozilla/5.0 (compatible; KALAM-PetaIsu/0.2; +https://website-kalam.vercel.app/peta-isu)";

async function ambilSumber(s: SumberRss): Promise<BeritaIsu[]> {
  try {
    const res = await fetch(s.url, {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(9000),
      next: { revalidate: 1800 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
    const berita: BeritaIsu[] = [];
    for (const item of items.slice(0, s.maks)) {
      const judul = ambilTag(item, "title");
      const url = ambilTag(item, "link");
      if (!judul || !url) continue;
      const tglMentah = ambilTag(item, "pubDate") || ambilTag(item, "dc:date");
      const tgl = tglMentah ? new Date(tglMentah) : new Date();
      berita.push({
        judul,
        ringkasan: ambilTag(item, "description").slice(0, 400),
        url,
        sumber: s.nama,
        tingkat: s.tingkat,
        level: s.level,
        asal: s.asal,
        tanggal: isNaN(tgl.getTime()) ? new Date().toISOString() : tgl.toISOString(),
      });
    }
    return berita;
  } catch {
    return [];
  }
}

/** Gempa terbaru dari data terbuka resmi BMKG (satu catatan resmi). */
async function ambilBmkg(): Promise<BeritaIsu[]> {
  try {
    const res = await fetch("https://data.bmkg.go.id/DataMKG/TEWS/autogempa.xml", {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(9000),
      next: { revalidate: 1800 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const mag = ambilTag(xml, "Magnitude");
    const wilayah = ambilTag(xml, "Wilayah");
    const waktu = ambilTag(xml, "DateTime");
    const potensi = ambilTag(xml, "Potensi");
    if (!mag || !wilayah) return [];
    const tgl = waktu ? new Date(waktu) : new Date();
    return [
      {
        judul: `Gempa magnitudo ${mag} di ${wilayah}`,
        ringkasan: `Data resmi BMKG. ${potensi}`.trim(),
        url: "https://www.bmkg.go.id/gempabumi/gempabumi-terkini.bmkg",
        sumber: "BMKG",
        tingkat: 1,
        level: "nasional",
        asal: "Sumber resmi",
        tanggal: isNaN(tgl.getTime()) ? new Date().toISOString() : tgl.toISOString(),
      },
    ];
  } catch {
    return [];
  }
}

/**
 * Sumber kampus UPI dari pihak kampus, diambil dari API publik
 * WordPress masing-masing unit. Hanya unit yang terverifikasi
 * mengembalikan judul, tautan, dan tanggal terkini dari server ini
 * (diuji 1 Jan 2027) yang masuk daftar. Kuota tiap unit dibatasi
 * kecil dan seimbang supaya satu fakultas tidak menelan peta kampus.
 * Yang dicoba dan gagal: FIP (401/403), FPBS/FPEB/FPSD/FPTI (404),
 * FPMIPA/FPTK (koneksi ditutup), Kampus Cibiru/Sumedang/Serang (404),
 * Perpustakaan (koneksi ditutup). Jalur lain yang ikut dicoba untuk
 * unit-unit itu (RSS, sitemap, rest_route) sama-sama terhalang
 * perlindungan bot. Direktorat Kemahasiswaan akhirnya lolos lewat
 * host ditmawa.upi.edu, dan unit pendukung lain yang API publiknya
 * terbuka ikut dipantau dengan kuota kecil.
 */
interface SumberWp {
  nama: string;
  host: string;
  maks: number;
}

const SUMBER_WP_KAMPUS: SumberWp[] = [
  { nama: "Kabar UPI (Humas)", host: "berita.upi.edu", maks: 8 },
  { nama: "Humas UPI", host: "humas.upi.edu", maks: 6 },
  { nama: "FPIPS UPI", host: "fpips.upi.edu", maks: 8 },
  { nama: "FPOK UPI", host: "fpok.upi.edu", maks: 6 },
  { nama: "Fakultas Kedokteran UPI", host: "fk.upi.edu", maks: 5 },
  { nama: "Sekolah Pascasarjana UPI", host: "sps.upi.edu", maks: 6 },
  { nama: "UPI Kampus Tasikmalaya", host: "kd-tasikmalaya.upi.edu", maks: 5 },
  { nama: "UPI Kampus Purwakarta", host: "kd-purwakarta.upi.edu", maks: 4 },
  { nama: "Direktorat Kemahasiswaan UPI", host: "ditmawa.upi.edu", maks: 6 },
  { nama: "DSTI UPI", host: "dsti.upi.edu", maks: 5 },
  { nama: "Biro Aset dan Lingkungan UPI", host: "sarpras.upi.edu", maks: 5 },
  { nama: "Direktorat Inovasi UPI", host: "inovasi.upi.edu", maks: 5 },
  { nama: "PPID UPI", host: "ppid.upi.edu", maks: 4 },
];

async function ambilSumberWp(s: SumberWp): Promise<BeritaIsu[]> {
  try {
    const res = await fetch(
      `https://${s.host}/wp-json/wp/v2/posts?per_page=${s.maks}&_fields=date,link,title,excerpt`,
      {
        headers: { "User-Agent": UA },
        signal: AbortSignal.timeout(9000),
        next: { revalidate: 1800 },
      },
    );
    if (!res.ok) return [];
    // Sebagian unit menyelipkan pesan galat PHP sebelum JSON-nya;
    // ambil larik JSON-nya saja supaya sumbernya tetap terbaca.
    const mentah = await res.text();
    const awal = mentah.indexOf("[{");
    if (awal < 0) return [];
    const data = JSON.parse(mentah.slice(awal)) as {
      date?: string;
      link?: string;
      title?: { rendered?: string };
      excerpt?: { rendered?: string };
    }[];
    if (!Array.isArray(data)) return [];
    return data
      .filter((b) => b.title?.rendered && b.link)
      .map((b) => ({
        judul: bersihkanTeks(b.title!.rendered!),
        ringkasan: bersihkanTeks(b.excerpt?.rendered ?? "").slice(0, 400),
        url: b.link!,
        sumber: s.nama,
        tingkat: 1 as TingkatSumber,
        level: "kampus" as LevelIsu,
        asal: "Pihak kampus",
        // Tanggal API dalam waktu setempat kampus (WIB).
        tanggal: b.date
          ? new Date(`${b.date}+07:00`).toISOString()
          : new Date().toISOString(),
      }));
  } catch {
    return [];
  }
}

export interface DataPetaIsu {
  berita: BeritaIsu[];
  sumberAktif: {
    nama: string;
    level: LevelIsu;
    tingkat: TingkatSumber;
    asal: string;
    jumlah: number;
  }[];
  diambilPada: string;
  /** Jejak pembersihan data, ditampilkan apa adanya di halaman. */
  statistik: { sebelumDedupe: number; duplikatDibuang: number };
}

/** Kata judul untuk membandingkan kemiripan antar-sumber. */
function kataJudul(judul: string): Set<string> {
  return new Set(
    judul
      .toLowerCase()
      .replace(/[^a-zà-ÿ0-9 ]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3),
  );
}

/**
 * Berita yang sama sering dimuat beberapa media dengan judul nyaris
 * sama. Yang dipertahankan satu saja: sumber bertingkat lebih baik,
 * ringkasannya lebih lengkap. Kemiripan diukur dari tumpang tindih
 * kata judul; ambangnya tinggi supaya berita berbeda tidak terbuang.
 */
function buangDuplikat(daftar: BeritaIsu[]): BeritaIsu[] {
  const urut = [...daftar].sort(
    (a, b) =>
      a.tingkat - b.tingkat ||
      b.ringkasan.length - a.ringkasan.length ||
      b.tanggal.localeCompare(a.tanggal),
  );
  const simpan: { berita: BeritaIsu; kata: Set<string> }[] = [];
  for (const b of urut) {
    const kata = kataJudul(b.judul);
    const mirip = simpan.some((s) => {
      if (kata.size === 0 || s.kata.size === 0) return false;
      let sama = 0;
      for (const k of kata) if (s.kata.has(k)) sama++;
      const gabungan = new Set([...kata, ...s.kata]).size;
      const terkandung = sama / Math.min(kata.size, s.kata.size);
      return sama / gabungan >= 0.55 || (terkandung >= 0.85 && Math.min(kata.size, s.kata.size) >= 5);
    });
    if (!mirip) simpan.push({ berita: b, kata });
  }
  return simpan.map((s) => s.berita);
}

export async function ambilDataPetaIsu(): Promise<DataPetaIsu> {
  const [perSumber, bmkg, perSumberKampus] = await Promise.all([
    Promise.all(SUMBER_RSS.map(ambilSumber)),
    ambilBmkg(),
    Promise.all(SUMBER_WP_KAMPUS.map(ambilSumberWp)),
  ]);
  const terlihat = new Set<string>();
  const berita: BeritaIsu[] = [];
  const sumberAktif: DataPetaIsu["sumberAktif"] = [];
  perSumber.forEach((daftar, i) => {
    if (daftar.length > 0) {
      sumberAktif.push({
        nama: SUMBER_RSS[i].nama,
        level: SUMBER_RSS[i].level,
        tingkat: SUMBER_RSS[i].tingkat,
        asal: SUMBER_RSS[i].asal,
        jumlah: daftar.length,
      });
    }
    for (const b of daftar) {
      const kunci = b.url.split("?")[0];
      if (terlihat.has(kunci)) continue;
      terlihat.add(kunci);
      berita.push(b);
    }
  });
  if (bmkg.length > 0) {
    sumberAktif.push({
      nama: "BMKG",
      level: "nasional",
      tingkat: 1,
      asal: "Sumber resmi",
      jumlah: bmkg.length,
    });
    berita.push(...bmkg);
  }
  perSumberKampus.forEach((daftar, i) => {
    if (daftar.length > 0) {
      sumberAktif.push({
        nama: SUMBER_WP_KAMPUS[i].nama,
        level: "kampus",
        tingkat: 1,
        asal: "Pihak kampus",
        jumlah: daftar.length,
      });
    }
    for (const b of daftar) {
      const kunci = b.url.split("?")[0];
      if (terlihat.has(kunci)) continue;
      terlihat.add(kunci);
      berita.push(b);
    }
  });
  const sebelumDedupe = berita.length;
  const bersih = buangDuplikat(berita);
  bersih.sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  return {
    berita: bersih,
    sumberAktif,
    diambilPada: new Date().toISOString(),
    statistik: {
      sebelumDedupe,
      duplikatDibuang: sebelumDedupe - bersih.length,
    },
  };
}

// =====================================================================
// EKSTRAKSI KATA KUNCI
// =====================================================================

const STOPWORDS = new Set(
  (
    // Indonesia: kata fungsi dan kata generik pemberitaan
    "yang dan di ke dari untuk dengan pada adalah ini itu tidak akan telah sudah juga atau " +
    "dalam sebagai oleh karena saat setelah sebelum hingga sampai antara tentang menjadi ada " +
    "dapat bisa lebih sangat para tersebut mereka kita kami saya anda dia ia nya pun lah kah " +
    "namun tetapi tapi serta yakni yaitu agar supaya jika kalau maka sehingga ketika meski " +
    "walaupun terhadap bagi tanpa melalui sejak selama setiap semua beberapa banyak lain " +
    "satu dua tiga empat lima pertama kedua ketiga kini sekarang hari kemarin besok tahun " +
    "bulan pekan minggu pagi siang sore malam kata ujar menurut katanya ungkap jelas terang " +
    "sebut tutur imbuh tambah lanjut papar tegas akui mengaku menyebut mengatakan menyatakan " +
    "menjelaskan mengungkapkan menambahkan melanjutkan menegaskan memastikan berharap meminta " +
    "mengimbau mengajak mengingatkan menilai melihat berharap ingin mau hendak perlu harus " +
    "boleh jangan belum masih lagi saja hanya bahkan justru memang tentu mungkin barangkali " +
    "seperti misalnya antara lain yakni diantaranya diantaranya tersebut berikut ini itu " +
    "senin selasa rabu kamis jumat sabtu minggu januari februari maret april mei juni juli " +
    "agustus september oktober november desember wib wit wita rp ribu juta miliar triliun " +
    "persen orang warga masyarakat pemerintah indonesia jakarta berita foto video lihat baca " +
    "simak klik halaman artikel sumber redaksi antara republika detik cnn aljazeera jazeera " +
    "terkait sejumlah berbagai berbagai sejumlah beberapa sejumlah dilakukan melakukan " +
    "dilakukan menjadi menjadi terdapat terjadi berlangsung digelar diadakan dilaksanakan " +
    "memiliki mempunyai menggunakan memakai melalui lewat bersama sama-sama kembali pulang " +
    "datang pergi tiba berangkat menuju arah pihak terkait setempat nasional daerah kota " +
    "kabupaten provinsi wilayah kawasan lokasi tempat daerah negeri negara bangsa rakyat " +
    "umum khusus tertentu berbagai masing-masing sendiri bersama-sama maupun kepada keluar mengalami memadati menjaga kembang mdash jadi tak usai terus mulai lalu sepanjang sebanyak seluruh situasi sambut menyambut menjelang jelang perayaan merayakan rayakan siapkan menyiapkan catat mencatat resmi ketua kelas badan hubungan tengah pusat anggota diduga akibat baru serikat sebanyak sejumlah berbagai " +
    // Inggris
    "the and for with from that this will have has had are was were been being its it as at " +
    "by on in of to a an or not but after before over under between about into through during " +
    "says said say new more most other than then them they their there these those who whom " +
    "what when where which while amid against among per via off out up down first second " +
    "year years day days week month time people government officials according report reports " +
    "news live update updates watch video photos photo read full story " +
    "hal cara soal atas bawah sini situ sempat bakal langsung terkait " +
    "terjadi menjadi dilakukan digelar berlangsung sejumlah berbagai " +
    "wilayah daerah setempat berikut tersebut yakni diantaranya " +
    "isolapos com www http https style text-align center span div class justify font-size href src img"
  ).split(/\s+/)
);

/** Tesaurus kecil: satukan varian penulisan yang jelas sama. */
const TESARUS: Record<string, string> = {
  "ai": "kecerdasan buatan",
  "artificial intelligence": "kecerdasan buatan",
  "judol": "judi online",
  "palestine": "palestina",
  "gaza strip": "gaza",
  "israeli": "israel",
  "ukraine": "ukraina",
  "russia": "rusia",
  "floods": "banjir",
  "flood": "banjir",
  "earthquake": "gempa",
  "climate": "iklim",
  "war": "perang",
  "students": "mahasiswa",
  "tahunbaru": "tahun baru",
  "donald": "donald trump",
  "trump": "donald trump",
  "student": "mahasiswa",
  // Nama tokoh yang sering ditulis sebagian; disatukan ke nama utuh
  // hanya bila rujukannya jelas dari kebiasaan pemberitaan.
  "prabowo": "prabowo subianto",
  "gibran": "gibran rakabuming",
  "jokowi": "joko widodo",
  "anies": "anies baswedan",
  "ganjar": "ganjar pranowo",
  "ridwan kamil": "ridwan kamil",
  "dedi": "dedi mulyadi",
  "kdm": "dedi mulyadi",
  "netanyahu": "benjamin netanyahu",
  "zelensky": "volodymyr zelensky",
  "putin": "vladimir putin",
  // Tempat dan lembaga
  "jabar": "jawa barat",
  "dki": "jakarta",
  "dki jakarta": "jakarta",
  "kemendikdasmen": "kementerian pendidikan dasar dan menengah",
  "kemendiktisaintek": "kementerian pendidikan tinggi",
  "pbb": "perserikatan bangsa-bangsa",
  "united nations": "perserikatan bangsa-bangsa",
  "ceasefire": "gencatan senjata",
  "cost of living": "biaya hidup",
};

function normalisasiKata(k: string): string {
  let w = k.toLowerCase().replace(/[^a-zà-ÿ0-9-]/g, "");
  if (w.endsWith("nya") && w.length > 6) w = w.slice(0, -3);
  return TESARUS[w] ?? w;
}

function tokenBermakna(teks: string): string[] {
  return teks
    .toLowerCase()
    .split(/[^a-zà-ÿ0-9-]+/)
    .map(normalisasiKata)
    .filter(
      (w) =>
        w.length >= 3 &&
        !STOPWORDS.has(w) &&
        !/^\d+$/.test(w) &&
        !/^-|-$/.test(w)
    );
}

/**
 * Entitas berhuruf kapital dari judul: rangkaian kata berawalan kapital
 * (bukan kata pertama judul, yang kapitalnya karena posisi kalimat).
 */
function entitasDariJudul(judul: string): string[] {
  const kata = judul.split(/\s+/);
  const hasil: string[] = [];
  let rangkaian: string[] = [];
  const dorong = () => {
    if (rangkaian.length > 0) {
      const e = rangkaian.join(" ").replace(/[.,:;!?()"']/g, "").trim();
      const kunci = normalisasiKata(e.toLowerCase());
      if ((e.length >= 3 || /^[A-Z]{2,6}$/.test(e)) && !STOPWORDS.has(kunci)) hasil.push(kunci);
    }
    rangkaian = [];
  };
  kata.forEach((k, i) => {
    const bersih = k.replace(/[.,:;!?()"']/g, "");
    const kapital =
      i > 0 && /^[A-ZÀ-Þ]/.test(bersih) && !/^[A-ZÀ-Þ]+$/.test(bersih.slice(1)) ||
      (i > 0 && /^[A-Z]{2,6}$/.test(bersih)); // akronim: DPR, BMKG, UPI
    if (kapital && bersih.length >= 2) rangkaian.push(bersih);
    else dorong();
  });
  dorong();
  return hasil;
}

/** Frasa penting yang dipertahankan utuh walau komponennya generik. */
const FRASA_PENTING = [
  "tahun baru", "pergantian tahun", "jawa barat", "amerika serikat",
  "donald trump", "kecerdasan buatan", "judi online", "media sosial",
  "rumah sakit", "bantuan sosial", "lalu lintas", "kesehatan mental",
  "perubahan iklim", "gempa bumi", "tanah longsor", "harga beras",
  "bahan bakar", "kekerasan seksual", "perlindungan anak",
  "gencatan senjata", "banjir bandang", "biaya kuliah", "lapangan kerja",
  "daya beli", "harga pangan", "pendidikan tinggi", "uang kuliah",
];

/** Kata kunci satu berita: kata tunggal, frasa dua kata, entitas. */
export function kataKunciBerita(b: BeritaIsu): string[] {
  const teks = `${b.judul}. ${b.ringkasan}`;
  const token = tokenBermakna(teks);
  const himpunan = new Set<string>();
  for (const t of token) himpunan.add(t);
  // frasa dua kata dari token berurutan pada judul saja (lebih bermakna)
  const tokenJudul = tokenBermakna(b.judul);
  for (let i = 0; i + 1 < tokenJudul.length; i++) {
    const frasa = `${tokenJudul[i]} ${tokenJudul[i + 1]}`;
    himpunan.add(TESARUS[frasa] ?? frasa);
  }
  const entitas = entitasDariJudul(b.judul);
  for (const e of entitas) himpunan.add(e);
  const teksKecil = teks.toLowerCase();
  for (const frasa of FRASA_PENTING) {
    if (teksKecil.includes(frasa)) himpunan.add(frasa);
  }
  // Frasa utuh menggantikan kata penyusunnya agar tidak muncul simpul
  // ganda seperti "jawa", "barat", dan "jawa barat" sekaligus.
  for (const frasa of [...FRASA_PENTING, ...entitas]) {
    if (frasa.includes(" ") && himpunan.has(frasa)) {
      for (const bagian of frasa.split(" ")) himpunan.delete(bagian);
    }
  }
  return [...himpunan];
}

// =====================================================================
// JARINGAN: simpul, garis asosiasi, klaster label propagation
// =====================================================================

export interface SimpulIsu {
  id: string;
  label: string;
  /** Jumlah berita yang memuat kata ini, apa adanya. */
  frekuensi: number;
  /**
   * Frekuensi sesudah bobot sumber diseimbangkan. Media yang mengirim
   * judul jauh lebih banyak tidak lagi menelan peta; angka berita yang
   * ditampilkan ke pengunjung tetap frekuensi aslinya.
   */
  bobot: number;
  klaster: number;
  /** rata-rata waktu terbit berita yang memuat kata ini (epoch ms) */
  rataWaktu: number;
  /** indeks berita (pada daftar terpilih) yang memuat kata ini */
  beritaIdx: number[];
}

export interface GarisIsu {
  a: string;
  b: string;
  koOkurensi: number;
  /** association strength: ko-okurensi / (frekuensi a × frekuensi b) */
  asosiasi: number;
}

export interface JaringanIsu {
  simpul: SimpulIsu[];
  garis: GarisIsu[];
  /** klaster terurut besar ke kecil, berisi kata paling menonjol */
  klaster: { id: number; kataUtama: string[]; jumlahSimpul: number }[];
  totalKataKunci: number;
}

const MAKS_KATA_PER_BERITA = 16;

export interface OpsiJaringan {
  maksSimpul?: number;
  /** Batas garis terkuat yang ditampilkan untuk tiap simpul. */
  maksGarisPerSimpul?: number;
}

export function bangunJaringan(
  berita: BeritaIsu[],
  ambangMinimum: number,
  opsi: OpsiJaringan = {}
): JaringanIsu {
  const maksSimpul = opsi.maksSimpul ?? 80;
  // Bobot tiap berita menurut jumlah judul sumbernya. Sumber yang
  // mengirim jauh lebih banyak judul bobotnya diperkecil, yang sedikit
  // diperbesar sedikit, dibatasi supaya tidak berbalik mendominasi.
  const jumlahPerSumber = new Map<string, number>();
  for (const b of berita)
    jumlahPerSumber.set(b.sumber, (jumlahPerSumber.get(b.sumber) ?? 0) + 1);
  const hitunganSumber = [...jumlahPerSumber.values()].sort((a, b) => a - b);
  const tengahSumber =
    hitunganSumber.length > 0
      ? hitunganSumber[Math.floor(hitunganSumber.length / 2)]
      : 1;
  const bobotBerita = berita.map((b) => {
    const n = jumlahPerSumber.get(b.sumber) ?? tengahSumber;
    return Math.min(1.35, Math.max(0.65, Math.sqrt(tengahSumber / Math.max(n, 1))));
  });
  // 1. Frekuensi dokumen tiap kata kunci
  const perBerita = berita.map(kataKunciBerita);
  const frekuensi = new Map<string, number>();
  const bobotKata = new Map<string, number>();
  const waktuTotal = new Map<string, number>();
  const beritaPerKata = new Map<string, number[]>();
  perBerita.forEach((kata, idx) => {
    const waktu = new Date(berita[idx].tanggal).getTime();
    for (const k of kata) {
      frekuensi.set(k, (frekuensi.get(k) ?? 0) + 1);
      bobotKata.set(k, (bobotKata.get(k) ?? 0) + bobotBerita[idx]);
      waktuTotal.set(k, (waktuTotal.get(k) ?? 0) + waktu);
      const daftar = beritaPerKata.get(k) ?? [];
      daftar.push(idx);
      beritaPerKata.set(k, daftar);
    }
  });

  // 2. Pilih simpul: lolos ambang, teratas menurut frekuensi.
  //    Frasa yang frekuensinya sama persis dengan kata tunggalnya
  //    dibuang agar tidak menggandakan simpul yang sama.
  let kandidat = [...frekuensi.entries()]
    .filter(([, f]) => f >= ambangMinimum)
    .sort(
      (a, b) =>
        (bobotKata.get(b[0]) ?? 0) - (bobotKata.get(a[0]) ?? 0) ||
        a[0].localeCompare(b[0]),
    );
  const freqKata = new Map(kandidat);
  kandidat = kandidat.filter(([k, f]) => {
    if (!k.includes(" ")) return true;
    const [w1, w2] = k.split(" ");
    return !(freqKata.get(w1) === f && freqKata.get(w2) === f);
  });
  const terpilih = kandidat.slice(0, maksSimpul);
  const idTerpilih = new Set(terpilih.map(([k]) => k));

  // 3. Ko-okurensi dalam berita yang sama (kata per berita dibatasi
  //    yang terkuat agar berita panjang tidak membuat garis semu)
  const koOkurensi = new Map<string, number>();
  perBerita.forEach((kata, idx) => {
    const ada = kata
      .filter((k) => idTerpilih.has(k))
      .sort((a, b) => (bobotKata.get(b) ?? 0) - (bobotKata.get(a) ?? 0))
      .slice(0, MAKS_KATA_PER_BERITA);
    for (let i = 0; i < ada.length; i++) {
      for (let j = i + 1; j < ada.length; j++) {
        const kunci = ada[i] < ada[j] ? `${ada[i]}|${ada[j]}` : `${ada[j]}|${ada[i]}`;
        koOkurensi.set(kunci, (koOkurensi.get(kunci) ?? 0) + bobotBerita[idx]);
      }
    }
  });
  let garis: GarisIsu[] = [...koOkurensi.entries()]
    .filter(([, c]) => c >= 1.6)
    .map(([kunci, c]) => {
      const [a, b] = kunci.split("|");
      return {
        a,
        b,
        koOkurensi: Math.round(c),
        asosiasi: c / ((bobotKata.get(a) ?? 1) * (bobotKata.get(b) ?? 1)),
      };
    })
    .sort((x, y) => y.asosiasi - x.asosiasi)
    .slice(0, 420);

  // Tampilan bersih: tiap simpul hanya mempertahankan garis terkuatnya.
  if (opsi.maksGarisPerSimpul) {
    const derajat = new Map<string, number>();
    garis = garis.filter((g) => {
      const da = derajat.get(g.a) ?? 0;
      const db = derajat.get(g.b) ?? 0;
      if (da >= opsi.maksGarisPerSimpul! || db >= opsi.maksGarisPerSimpul!) return false;
      derajat.set(g.a, da + 1);
      derajat.set(g.b, db + 1);
      return true;
    });
  }

  // Simpul tanpa garis sama sekali tetap ditampilkan bila frekuensinya
  // tinggi; yang kecil dan terisolasi dibuang agar peta terbaca.
  const terhubung = new Set<string>();
  garis.forEach((g) => {
    terhubung.add(g.a);
    terhubung.add(g.b);
  });
  const simpulAkhir = terpilih.filter(
    ([k, f]) => terhubung.has(k) || f >= ambangMinimum * 3
  );
  const idAkhir = new Set(simpulAkhir.map(([k]) => k));
  garis = garis.filter((g) => idAkhir.has(g.a) && idAkhir.has(g.b));

  // 4. Klaster: label propagation deterministik berbobot asosiasi
  const tetangga = new Map<string, { id: string; bobot: number }[]>();
  for (const g of garis) {
    const bobot = g.asosiasi * 1000 + g.koOkurensi * 0.01;
    (tetangga.get(g.a) ?? tetangga.set(g.a, []).get(g.a)!).push({ id: g.b, bobot });
    (tetangga.get(g.b) ?? tetangga.set(g.b, []).get(g.b)!).push({ id: g.a, bobot });
  }
  const label = new Map<string, string>(simpulAkhir.map(([k]) => [k, k]));
  const urutan = [...simpulAkhir]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([k]) => k);
  for (let putaran = 0; putaran < 30; putaran++) {
    let berubah = false;
    for (const id of urutan) {
      const skor = new Map<string, number>();
      for (const t of tetangga.get(id) ?? []) {
        const l = label.get(t.id)!;
        skor.set(l, (skor.get(l) ?? 0) + t.bobot);
      }
      if (skor.size === 0) continue;
      const terbaik = [...skor.entries()].sort(
        (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
      )[0][0];
      if (terbaik !== label.get(id)) {
        label.set(id, terbaik);
        berubah = true;
      }
    }
    if (!berubah) break;
  }
  // Nomor klaster terurut menurut total frekuensi anggotanya
  const grup = new Map<string, string[]>();
  for (const [k] of simpulAkhir) {
    const l = label.get(k)!;
    (grup.get(l) ?? grup.set(l, []).get(l)!).push(k);
  }
  const grupTerurut = [...grup.values()].sort((a, b) => {
    const total = (g: string[]) => g.reduce((s, k) => s + (frekuensi.get(k) ?? 0), 0);
    return total(b) - total(a);
  });
  const nomorKlaster = new Map<string, number>();
  grupTerurut.forEach((g, i) => g.forEach((k) => nomorKlaster.set(k, i)));

  const simpul: SimpulIsu[] = simpulAkhir.map(([k, f]) => ({
    id: k,
    label: k,
    frekuensi: f,
    bobot: bobotKata.get(k) ?? f,
    klaster: nomorKlaster.get(k) ?? 0,
    rataWaktu: (waktuTotal.get(k) ?? 0) / f,
    beritaIdx: beritaPerKata.get(k) ?? [],
  }));

  return {
    simpul,
    garis,
    klaster: grupTerurut.map((g, i) => ({
      id: i,
      kataUtama: [...g]
        .sort((a, b) => (frekuensi.get(b) ?? 0) - (frekuensi.get(a) ?? 0))
        .slice(0, 4),
      jumlahSimpul: g.length,
    })),
    totalKataKunci: frekuensi.size,
  };
}

// =====================================================================
// GUGUS ISU UTAMA — tampilan bawaan yang sederhana.
// Klaster kata kunci diringkas menjadi 7–10 gugus isu terbesar.
// Nama gugus diambil dari kata kunci terkuatnya, ukuran dari jumlah
// berita berbeda yang memuat kata kunci penyusunnya. Bukti tiap gugus
// (sumber, level, rentang waktu) dihitung dari berita yang sama.
// =====================================================================

export interface GugusIsu {
  id: number;
  nama: string;
  kataPenyusun: { label: string; frekuensi: number }[];
  jumlahBerita: number;
  beritaIdx: number[];
  sumber: { nama: string; tingkat: TingkatSumber; jumlah: number }[];
  level: { level: LevelIsu; jumlah: number }[];
  terawal: string;
  terbaru: string;
}

export interface GarisGugus {
  a: number;
  b: number;
  /** berita yang memuat kata kunci dari kedua gugus */
  beritaBersama: number;
}

export interface HasilGugus {
  gugus: GugusIsu[];
  garis: GarisGugus[];
  totalKataKunci: number;
}

/** Kata tunggal yang terlalu umum untuk menjadi nama gugus. */
const BUKAN_NAMA = new Set([
  "jawa", "barat", "pergantian", "rumah", "desa", "kecamatan", "kabupaten",
  "kota", "wilayah", "kasus", "pihak", "acara", "kegiatan", "program",
  "timur", "jalan", "guna", "sebuah", "salah", "air", "luar", "ribuan", "momentum",
]);

const AKRONIM = new Set(["bmkg", "pbb", "dki", "dpr", "kpk", "tni", "polri", "upi", "jtt", "ai"]);

function judulKata(s: string): string {
  return s
    .split(" ")
    .map((w) => (AKRONIM.has(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

/** Nama gugus dari 2–3 kata kunci terkuat yang tidak saling menelan. */
function namaGugus(kata: { label: string; frekuensi: number }[]): string {
  const terpilih: string[] = [];
  const tokenTerpakai = new Set<string>();
  for (const k of kata) {
    if (terpilih.length >= 3) break;
    if (BUKAN_NAMA.has(k.label)) continue;
    const token = k.label.split(" ");
    if (token.some((t) => tokenTerpakai.has(t))) continue;
    terpilih.push(k.label);
    token.forEach((t) => tokenTerpakai.add(t));
  }
  if (terpilih.length === 0 && kata.length > 0) terpilih.push(kata[0].label);
  const nama = terpilih.map(judulKata);
  if (nama.length === 1) return nama[0];
  return `${nama.slice(0, -1).join(", ")} & ${nama[nama.length - 1]}`;
}

export function bangunGugus(berita: BeritaIsu[]): HasilGugus {
  // Jaringan penuh dipakai untuk menemukan klaster; yang ditampilkan
  // ke pengunjung hanya ringkasan gugusnya.
  const jaringan = bangunJaringan(berita, berita.length < 40 ? 2 : 3, { maksSimpul: 80 });

  const perKlaster = new Map<number, SimpulIsu[]>();
  for (const s of jaringan.simpul) {
    (perKlaster.get(s.klaster) ?? perKlaster.set(s.klaster, []).get(s.klaster)!).push(s);
  }

  const ringkas = [...perKlaster.entries()].map(([id, anggota]) => {
    const idx = [...new Set(anggota.flatMap((s) => s.beritaIdx))].sort(
      (a, b) => berita[b].tanggal.localeCompare(berita[a].tanggal)
    );
    const kata = [...anggota]
      .sort((a, b) => b.frekuensi - a.frekuensi)
      .map((s) => ({ label: s.label, frekuensi: s.frekuensi }));
    return { id, anggota, idx, kata };
  });
  ringkas.sort((a, b) => b.idx.length - a.idx.length);
  const teratas = ringkas.slice(0, 10);

  const gugus: GugusIsu[] = teratas.map((r, i) => {
    const perSumber = new Map<string, { nama: string; tingkat: TingkatSumber; jumlah: number }>();
    const perLevel = new Map<LevelIsu, number>();
    let terawal = "";
    let terbaru = "";
    for (const idx of r.idx) {
      const b = berita[idx];
      const s = perSumber.get(b.sumber) ?? { nama: b.sumber, tingkat: b.tingkat, jumlah: 0 };
      s.jumlah++;
      perSumber.set(b.sumber, s);
      perLevel.set(b.level, (perLevel.get(b.level) ?? 0) + 1);
      if (!terawal || b.tanggal < terawal) terawal = b.tanggal;
      if (!terbaru || b.tanggal > terbaru) terbaru = b.tanggal;
    }
    return {
      id: i,
      nama: namaGugus(r.kata),
      kataPenyusun: r.kata.slice(0, 8),
      jumlahBerita: r.idx.length,
      beritaIdx: r.idx,
      sumber: [...perSumber.values()].sort(
        (a, b) => b.jumlah - a.jumlah || a.tingkat - b.tingkat
      ),
      level: [...perLevel.entries()]
        .map(([level, jumlah]) => ({ level, jumlah }))
        .sort((a, b) => b.jumlah - a.jumlah),
      terawal,
      terbaru,
    };
  });

  // Garis antar-gugus: hanya yang benar-benar berkaitan, sedikit saja.
  const himpunanIdx = teratas.map((r) => new Set(r.idx));
  const calon: GarisGugus[] = [];
  for (let i = 0; i < teratas.length; i++) {
    for (let j = i + 1; j < teratas.length; j++) {
      let bersama = 0;
      for (const idx of himpunanIdx[i]) if (himpunanIdx[j].has(idx)) bersama++;
      const ambang = Math.max(3, Math.ceil(0.18 * Math.min(teratas[i].idx.length, teratas[j].idx.length)));
      if (bersama >= ambang) calon.push({ a: i, b: j, beritaBersama: bersama });
    }
  }
  calon.sort((a, b) => b.beritaBersama - a.beritaBersama);
  const derajat = new Map<number, number>();
  const garis = calon
    .filter((g) => {
      const da = derajat.get(g.a) ?? 0;
      const db = derajat.get(g.b) ?? 0;
      if (da >= 1 || db >= 1) return false;
      derajat.set(g.a, da + 1);
      derajat.set(g.b, db + 1);
      return true;
    })
    .slice(0, 5);

  return { gugus, garis, totalKataKunci: jaringan.totalKataKunci };
}
