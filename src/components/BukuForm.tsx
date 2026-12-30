"use client";

import { useState } from "react";
import {
  buatSlug,
  KATEGORI_BUKU,
  supabaseBrowser,
  type BukuDb,
  type StatusBukuDb,
} from "@/lib/supabase";

const kelasInput =
  "mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-primary-700 focus:ring-2 focus:ring-primary-200";
const kelasLabel = "block text-sm font-bold text-primary-900";
const kelasBantuan = "mt-1 text-sm text-slate-500";

interface Props {
  /** Buku yang sedang diubah; kosong berarti menambah buku baru. */
  awal?: BukuDb | null;
  onSelesai: () => void;
  onBatal: () => void;
}

export default function BukuForm({ awal, onSelesai, onBatal }: Props) {
  const [judul, setJudul] = useState(awal?.judul ?? "");
  const [penulis, setPenulis] = useState(awal?.penulis ?? "");
  const [kategori, setKategori] = useState(awal?.kategori ?? KATEGORI_BUKU[0]);
  const [kategoriBaru, setKategoriBaru] = useState("");
  const [penerbit, setPenerbit] = useState(awal?.penerbit ?? "");
  const [tahun, setTahun] = useState(awal?.tahun ? String(awal.tahun) : "");
  const [jumlah, setJumlah] = useState(String(awal?.jumlah_eksemplar ?? 1));
  const [status, setStatus] = useState<StatusBukuDb>(awal?.status ?? "Tersedia");
  const [deskripsi, setDeskripsi] = useState(awal?.deskripsi ?? "");
  const [sampulUrl, setSampulUrl] = useState(awal?.sampul_url ?? "");
  const [berkasSampul, setBerkasSampul] = useState<File | null>(null);
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  const kategoriPilihan = KATEGORI_BUKU.includes(kategori)
    ? KATEGORI_BUKU
    : [kategori, ...KATEGORI_BUKU];

  async function simpan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const supabase = supabaseBrowser();
    if (!supabase) {
      setPesan("Database admin belum terhubung. Hubungi pengelola website.");
      return;
    }
    const tahunAngka = tahun.trim() ? Number(tahun) : null;
    if (tahunAngka !== null && (!Number.isInteger(tahunAngka) || tahunAngka < 1000 || tahunAngka > 2100)) {
      setPesan("Tahun terbit tidak masuk akal. Periksa lagi, ya.");
      return;
    }
    const jumlahAngka = Number(jumlah);
    if (!Number.isInteger(jumlahAngka) || jumlahAngka < 0) {
      setPesan("Jumlah eksemplar harus bilangan bulat nol atau lebih.");
      return;
    }
    setProses(true);
    setPesan("");
    try {
      let sampul = sampulUrl.trim() || null;
      if (berkasSampul) {
        if (berkasSampul.size > 5 * 1024 * 1024) {
          throw new Error("Gambar sampul lebih dari 5 MB. Perkecil dulu, ya.");
        }
        const namaBersih = berkasSampul.name
          .toLowerCase()
          .replace(/[^a-z0-9.]+/g, "-");
        const jalur = `${buatSlug(judul) || "buku"}/${Date.now()}-${namaBersih}`;
        const { error: galatUnggah } = await supabase.storage
          .from("buku-gambar")
          .upload(jalur, berkasSampul, { upsert: false });
        if (galatUnggah) throw new Error(`Unggah sampul gagal: ${galatUnggah.message}`);
        sampul = supabase.storage.from("buku-gambar").getPublicUrl(jalur).data.publicUrl;
      }

      const { data: sesi } = await supabase.auth.getUser();
      const baris = {
        judul: judul.trim(),
        penulis: penulis.trim(),
        kategori: kategoriBaru.trim() || kategori,
        penerbit: penerbit.trim(),
        tahun: tahunAngka,
        jumlah_eksemplar: jumlahAngka,
        status,
        sampul_url: sampul,
        deskripsi: deskripsi.trim(),
        dibuat_oleh: awal?.dibuat_oleh ?? sesi.user?.id ?? null,
      };
      const { error } = awal
        ? await supabase.from("buku").update(baris).eq("id", awal.id)
        : await supabase.from("buku").insert(baris);
      if (error) throw new Error(`Menyimpan gagal: ${error.message}`);
      onSelesai();
    } catch (galat) {
      setPesan(galat instanceof Error ? galat.message : "Terjadi kesalahan. Coba lagi.");
    } finally {
      setProses(false);
    }
  }

  return (
    <form
      onSubmit={simpan}
      className="rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_24px_rgba(25,67,80,0.08)] sm:p-8"
    >
      <h2 className="text-2xl font-extrabold tracking-tight text-primary-900">
        {awal ? "Ubah Buku" : "Tambah Buku ke Katalog"}
      </h2>
      <p className="mt-2 max-w-2xl leading-7 text-slate-600">
        Buku yang disimpan langsung tampil di katalog publik /inventaris, bergabung
        dengan katalog lama. Periksa dulu lewat pencarian di halaman itu supaya tidak
        ada judul yang tercatat dua kali.
      </p>

      <div className="mt-6">
        <label htmlFor="judulBuku" className={kelasLabel}>
          Judul Buku
        </label>
        <input
          id="judulBuku"
          required
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Judul buku"
          className={kelasInput}
        />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="penulisBuku" className={kelasLabel}>
            Penulis
          </label>
          <input
            id="penulisBuku"
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            placeholder="Nama penulis (boleh kosong)"
            className={kelasInput}
          />
        </div>
        <div>
          <label htmlFor="kategoriBuku" className={kelasLabel}>
            Kategori
          </label>
          <select
            id="kategoriBuku"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className={kelasInput}
          >
            {kategoriPilihan.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="kategoriBaru" className={kelasLabel}>
          atau Kategori Baru
        </label>
        <input
          id="kategoriBaru"
          value={kategoriBaru}
          onChange={(e) => setKategoriBaru(e.target.value)}
          placeholder="Kosongkan bila memakai kategori di atas"
          className={kelasInput}
        />
        <p className={kelasBantuan}>
          Kategori baru otomatis muncul sebagai tombol filter di katalog publik.
        </p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="penerbit" className={kelasLabel}>
            Penerbit
          </label>
          <input
            id="penerbit"
            value={penerbit}
            onChange={(e) => setPenerbit(e.target.value)}
            placeholder="Nama penerbit"
            className={kelasInput}
          />
        </div>
        <div>
          <label htmlFor="tahun" className={kelasLabel}>
            Tahun Terbit
          </label>
          <input
            id="tahun"
            type="number"
            inputMode="numeric"
            min={1000}
            max={2100}
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            placeholder="2026"
            className={kelasInput}
          />
        </div>
        <div>
          <label htmlFor="jumlah" className={kelasLabel}>
            Jumlah Eksemplar
          </label>
          <input
            id="jumlah"
            type="number"
            inputMode="numeric"
            min={0}
            required
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className={kelasInput}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="deskripsiBuku" className={kelasLabel}>
          Deskripsi Singkat
        </label>
        <textarea
          id="deskripsiBuku"
          rows={3}
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          placeholder="Satu sampai tiga kalimat tentang isi buku (boleh kosong)."
          className={kelasInput}
        />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sampulBuku" className={kelasLabel}>
            Unggah Gambar Sampul
          </label>
          <input
            id="sampulBuku"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            onChange={(e) => setBerkasSampul(e.target.files?.[0] ?? null)}
            className={`${kelasInput} file:mr-3 file:rounded-full file:border-0 file:bg-primary-800 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white`}
          />
          <p className={kelasBantuan}>
            JPG, PNG, WebP, GIF, atau SVG. Maksimal 5 MB. Tanpa sampul, kartu memakai
            blok teal berpola seperti katalog lama.
          </p>
        </div>
        <div>
          <label htmlFor="sampulUrlBuku" className={kelasLabel}>
            atau URL Sampul
          </label>
          <input
            id="sampulUrlBuku"
            type="url"
            value={sampulUrl}
            onChange={(e) => setSampulUrl(e.target.value)}
            placeholder="https://…"
            className={kelasInput}
          />
          <p className={kelasBantuan}>Kosongkan bila mengunggah berkas.</p>
        </div>
      </div>

      {(berkasSampul || sampulUrl) && (
        <div className="mt-5">
          <p className={kelasLabel}>Pratinjau Sampul</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={berkasSampul ? URL.createObjectURL(berkasSampul) : sampulUrl}
            alt="Pratinjau sampul buku"
            className="mt-2 h-56 w-40 rounded-2xl object-cover"
          />
        </div>
      )}

      <div className="mt-5">
        <label htmlFor="statusBuku" className={kelasLabel}>
          Status
        </label>
        <select
          id="statusBuku"
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusBukuDb)}
          className={`${kelasInput} sm:w-64`}
        >
          <option value="Tersedia">Tersedia — bisa dipinjam</option>
          <option value="Dipinjam">Dipinjam — sedang keluar</option>
        </select>
      </div>

      {pesan && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {pesan}
        </p>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={proses}
          className="rounded-full bg-gold-400 px-7 py-3 text-base font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {proses ? "Sedang menyimpan…" : awal ? "Simpan Perubahan" : "Tambah ke Katalog"}
        </button>
        <button
          type="button"
          onClick={onBatal}
          disabled={proses}
          className="rounded-full border-2 border-primary-200 bg-white px-7 py-3 text-base font-bold text-primary-800 transition hover:border-primary-400 disabled:opacity-60"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
