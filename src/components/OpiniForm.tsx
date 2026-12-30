"use client";

import { useState } from "react";
import { hariIniWIB } from "@/lib/format";
import {
  buatSlug,
  KATEGORI_OPINI,
  supabaseBrowser,
  type OpiniDb,
  type StatusOpini,
} from "@/lib/supabase";
import type { KategoriOpini } from "@/lib/types";

const kelasInput =
  "mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-primary-700 focus:ring-2 focus:ring-primary-200";
const kelasLabel = "block text-sm font-bold text-primary-900";
const kelasBantuan = "mt-1 text-sm text-slate-500";

interface Props {
  /** Opini yang sedang diubah; kosong berarti menulis opini baru. */
  awal?: OpiniDb | null;
  onSelesai: () => void;
  onBatal: () => void;
}

export default function OpiniForm({ awal, onSelesai, onBatal }: Props) {
  const [judul, setJudul] = useState(awal?.judul ?? "");
  const [slug, setSlug] = useState(awal?.slug ?? "");
  const [slugManual, setSlugManual] = useState(Boolean(awal));
  const [penulis, setPenulis] = useState(awal?.penulis ?? "");
  const [kategori, setKategori] = useState<KategoriOpini>(awal?.kategori ?? "Keislaman");
  const [tanggal, setTanggal] = useState(awal?.tanggal ?? hariIniWIB());
  const [ringkasan, setRingkasan] = useState(awal?.ringkasan ?? "");
  const [isi, setIsi] = useState(awal?.isi ?? "");
  const [sampulUrl, setSampulUrl] = useState(awal?.sampul_url ?? "");
  const [status, setStatus] = useState<StatusOpini>(awal?.status ?? "draf");
  const [berkasSampul, setBerkasSampul] = useState<File | null>(null);
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  function ubahJudul(nilai: string) {
    setJudul(nilai);
    if (!slugManual) setSlug(buatSlug(nilai));
  }

  async function simpan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const supabase = supabaseBrowser();
    if (!supabase) {
      setPesan("Database admin belum terhubung. Hubungi pengelola website.");
      return;
    }
    const slugBersih = buatSlug(slug || judul);
    if (!slugBersih) {
      setPesan("Slug kosong. Isi judul atau slug terlebih dahulu.");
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
        const jalur = `${slugBersih}/${Date.now()}-${namaBersih}`;
        const { error: galatUnggah } = await supabase.storage
          .from("opini-gambar")
          .upload(jalur, berkasSampul, { upsert: false });
        if (galatUnggah) throw new Error(`Unggah sampul gagal: ${galatUnggah.message}`);
        sampul = supabase.storage.from("opini-gambar").getPublicUrl(jalur).data.publicUrl;
      }

      const { data: sesi } = await supabase.auth.getUser();
      const baris = {
        judul: judul.trim(),
        slug: slugBersih,
        penulis: penulis.trim(),
        kategori,
        ringkasan: ringkasan.trim(),
        isi,
        sampul_url: sampul,
        status,
        tanggal,
        dibuat_oleh: awal?.dibuat_oleh ?? sesi.user?.id ?? null,
      };
      const { error } = awal
        ? await supabase.from("opini").update(baris).eq("id", awal.id)
        : await supabase.from("opini").insert(baris);
      if (error) {
        throw new Error(
          error.code === "23505"
            ? "Slug ini sudah dipakai opini lain. Ubah slugnya sedikit, ya."
            : `Menyimpan gagal: ${error.message}`,
        );
      }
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
        {awal ? "Ubah Opini" : "Tulis Opini Baru"}
      </h2>

      <div className="mt-6">
        <label htmlFor="judul" className={kelasLabel}>
          Judul
        </label>
        <input
          id="judul"
          required
          value={judul}
          onChange={(e) => ubahJudul(e.target.value)}
          placeholder="Judul opini"
          className={kelasInput}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="slug" className={kelasLabel}>
          Slug (alamat URL)
        </label>
        <input
          id="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlugManual(true);
            setSlug(e.target.value);
          }}
          placeholder="judul-opini"
          className={kelasInput}
        />
        <p className={kelasBantuan}>
          Halaman publiknya menjadi /opini/{buatSlug(slug || judul) || "…"}. Huruf kecil
          dan tanda hubung saja, dan harus unik.
        </p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="penulis" className={kelasLabel}>
            Penulis
          </label>
          <input
            id="penulis"
            required
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            placeholder="Nama penulis"
            className={kelasInput}
          />
        </div>
        <div>
          <label htmlFor="kategori" className={kelasLabel}>
            Kategori
          </label>
          <select
            id="kategori"
            value={kategori}
            onChange={(e) => setKategori(e.target.value as KategoriOpini)}
            className={kelasInput}
          >
            {KATEGORI_OPINI.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tanggal" className={kelasLabel}>
            Tanggal
          </label>
          <input
            id="tanggal"
            type="date"
            required
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className={kelasInput}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="ringkasan" className={kelasLabel}>
          Ringkasan
        </label>
        <textarea
          id="ringkasan"
          required
          rows={3}
          value={ringkasan}
          onChange={(e) => setRingkasan(e.target.value)}
          placeholder="Satu sampai dua kalimat yang tampil di kartu opini."
          className={kelasInput}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="isi" className={kelasLabel}>
          Isi Tulisan (Markdown)
        </label>
        <textarea
          id="isi"
          required
          rows={16}
          value={isi}
          onChange={(e) => setIsi(e.target.value)}
          placeholder={
            "Paragraf pembuka…\n\n## Subjudul\n\nParagraf berikutnya. **Tebal**, *miring*, dan > kutipan bisa dipakai."
          }
          className={`${kelasInput} font-mono text-sm leading-6`}
        />
        <p className={kelasBantuan}>
          Pisahkan paragraf dengan satu baris kosong. Panduan format lengkap ada di tab
          Panduan.
        </p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sampul" className={kelasLabel}>
            Unggah Gambar Sampul
          </label>
          <input
            id="sampul"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            onChange={(e) => setBerkasSampul(e.target.files?.[0] ?? null)}
            className={`${kelasInput} file:mr-3 file:rounded-full file:border-0 file:bg-primary-800 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white`}
          />
          <p className={kelasBantuan}>JPG, PNG, WebP, GIF, atau SVG. Maksimal 5 MB.</p>
        </div>
        <div>
          <label htmlFor="sampulUrl" className={kelasLabel}>
            atau URL Sampul
          </label>
          <input
            id="sampulUrl"
            type="url"
            value={sampulUrl}
            onChange={(e) => setSampulUrl(e.target.value)}
            placeholder="https://…"
            className={kelasInput}
          />
          <p className={kelasBantuan}>
            Kosongkan bila mengunggah berkas atau belum ada sampul.
          </p>
        </div>
      </div>

      {(berkasSampul || sampulUrl) && (
        <div className="mt-5">
          <p className={kelasLabel}>Pratinjau Sampul</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={berkasSampul ? URL.createObjectURL(berkasSampul) : sampulUrl}
            alt="Pratinjau gambar sampul"
            className="mt-2 h-44 w-full rounded-2xl object-cover sm:w-80"
          />
        </div>
      )}

      <div className="mt-5">
        <label htmlFor="status" className={kelasLabel}>
          Status
        </label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusOpini)}
          className={`${kelasInput} sm:w-64`}
        >
          <option value="draf">Draf — hanya terlihat admin</option>
          <option value="terbit">Terbit — tampil di halaman publik</option>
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
          {proses
            ? "Sedang menyimpan…"
            : status === "terbit"
              ? "Simpan dan Terbitkan"
              : "Simpan sebagai Draf"}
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
