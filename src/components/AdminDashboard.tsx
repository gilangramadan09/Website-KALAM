"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import BukuForm from "@/components/BukuForm";
import OpiniForm from "@/components/OpiniForm";
import PanduanAdmin from "@/components/PanduanAdmin";
import { formatTanggal } from "@/lib/format";
import {
  supabaseBrowser,
  supabaseTerkonfigurasi,
  type BukuDb,
  type OpiniDb,
  type ProfilAdmin,
} from "@/lib/supabase";

type Tab = "panduan" | "daftar" | "tulis" | "buku" | "tambah-buku";
type Keadaan = "memuat" | "belum-masuk" | "menunggu" | "admin" | "galat";

export default function AdminDashboard() {
  const [keadaan, setKeadaan] = useState<Keadaan>("memuat");
  const [profil, setProfil] = useState<ProfilAdmin | null>(null);
  const [tab, setTab] = useState<Tab>("daftar");
  const [daftar, setDaftar] = useState<OpiniDb[]>([]);
  const [diubah, setDiubah] = useState<OpiniDb | null>(null);
  const [daftarBuku, setDaftarBuku] = useState<BukuDb[]>([]);
  const [diubahBuku, setDiubahBuku] = useState<BukuDb | null>(null);
  const [pesan, setPesan] = useState("");

  const muatDaftar = useCallback(async () => {
    const supabase = supabaseBrowser();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("opini")
      .select("*")
      .order("tanggal", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      setPesan(`Daftar opini gagal dimuat: ${error.message}`);
      return;
    }
    setDaftar((data ?? []) as OpiniDb[]);
  }, []);

  const muatBuku = useCallback(async () => {
    const supabase = supabaseBrowser();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("buku")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      setPesan(`Daftar buku gagal dimuat: ${error.message}`);
      return;
    }
    setDaftarBuku((data ?? []) as BukuDb[]);
  }, []);

  useEffect(() => {
    let aktif = true;
    async function periksa() {
      const supabase = supabaseBrowser();
      if (!supabase) {
        if (aktif) setKeadaan("galat");
        return;
      }
      const { data: sesi } = await supabase.auth.getSession();
      if (!sesi.session) {
        if (aktif) setKeadaan("belum-masuk");
        return;
      }
      const { data, error } = await supabase
        .from("profiles")
        .select("id, email, nama, role")
        .eq("id", sesi.session.user.id)
        .maybeSingle();
      if (!aktif) return;
      if (error || !data) {
        setPesan(
          "Profil admin belum ditemukan. Pastikan setup database (supabase/setup.sql) sudah dijalankan.",
        );
        setKeadaan("galat");
        return;
      }
      const p = data as ProfilAdmin;
      setProfil(p);
      if (p.role !== "admin") {
        setKeadaan("menunggu");
        return;
      }
      setKeadaan("admin");
      await Promise.all([muatDaftar(), muatBuku()]);
    }
    periksa();
    return () => {
      aktif = false;
    };
  }, [muatDaftar, muatBuku]);

  async function keluar() {
    const supabase = supabaseBrowser();
    await supabase?.auth.signOut();
    window.location.href = "/login";
  }

  async function hapus(opini: OpiniDb) {
    if (
      !window.confirm(
        `Hapus opini "${opini.judul}"? Tindakan ini tidak bisa dibatalkan.`,
      )
    ) {
      return;
    }
    const supabase = supabaseBrowser();
    if (!supabase) return;
    const { error } = await supabase.from("opini").delete().eq("id", opini.id);
    if (error) {
      setPesan(`Menghapus gagal: ${error.message}`);
      return;
    }
    setPesan(`Opini "${opini.judul}" sudah dihapus.`);
    await muatDaftar();
  }

  async function alihkanStatus(opini: OpiniDb) {
    const supabase = supabaseBrowser();
    if (!supabase) return;
    const statusBaru = opini.status === "terbit" ? "draf" : "terbit";
    const { error } = await supabase
      .from("opini")
      .update({ status: statusBaru })
      .eq("id", opini.id);
    if (error) {
      setPesan(`Mengubah status gagal: ${error.message}`);
      return;
    }
    setPesan(
      statusBaru === "terbit"
        ? `Opini "${opini.judul}" diterbitkan. Tampil di /opini paling lambat 60 detik lagi.`
        : `Opini "${opini.judul}" ditarik menjadi draf.`,
    );
    await muatDaftar();
  }

  async function hapusBuku(buku: BukuDb) {
    if (
      !window.confirm(
        `Hapus buku "${buku.judul}" dari katalog? Tindakan ini tidak bisa dibatalkan.`,
      )
    ) {
      return;
    }
    const supabase = supabaseBrowser();
    if (!supabase) return;
    const { error } = await supabase.from("buku").delete().eq("id", buku.id);
    if (error) {
      setPesan(`Menghapus buku gagal: ${error.message}`);
      return;
    }
    setPesan(`Buku "${buku.judul}" sudah dihapus dari katalog.`);
    await muatBuku();
  }

  async function alihkanStatusBuku(buku: BukuDb) {
    const supabase = supabaseBrowser();
    if (!supabase) return;
    const statusBaru = buku.status === "Tersedia" ? "Dipinjam" : "Tersedia";
    const { error } = await supabase
      .from("buku")
      .update({ status: statusBaru })
      .eq("id", buku.id);
    if (error) {
      setPesan(`Mengubah status buku gagal: ${error.message}`);
      return;
    }
    setPesan(`Buku "${buku.judul}" sekarang berstatus ${statusBaru}.`);
    await muatBuku();
  }

  if (!supabaseTerkonfigurasi || keadaan === "galat") {
    return (
      <KotakPesan judul="Database admin belum terhubung">
        <p>
          {pesan ||
            "Variabel NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi. Isi di .env.local atau di Vercel, lalu deploy ulang."}
        </p>
      </KotakPesan>
    );
  }

  if (keadaan === "memuat") {
    return (
      <KotakPesan judul="Dashboard Admin">
        <p>Sedang memeriksa sesi masuk…</p>
      </KotakPesan>
    );
  }

  if (keadaan === "belum-masuk") {
    return (
      <KotakPesan judul="Dashboard Admin">
        <p>Halaman ini khusus admin website. Silakan masuk terlebih dahulu.</p>
        <Link
          href="/login"
          className="mt-5 inline-block rounded-full bg-gold-400 px-7 py-3 font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:bg-gold-300"
        >
          Masuk
        </Link>
      </KotakPesan>
    );
  }

  if (keadaan === "menunggu") {
    return (
      <KotakPesan judul="Menunggu Persetujuan">
        <p>
          Akun {profil?.email} sudah terdaftar, tetapi belum disetujui sebagai admin.
          Dashboard terbuka sesudah pengelola database menyetujui akun ini.
        </p>
        <button
          type="button"
          onClick={keluar}
          className="mt-5 rounded-full border-2 border-primary-200 bg-white px-7 py-3 font-bold text-primary-800 transition hover:border-primary-400"
        >
          Keluar
        </button>
      </KotakPesan>
    );
  }

  const tabTombol: { id: Tab; label: string }[] = [
    { id: "daftar", label: "Daftar Opini" },
    { id: "tulis", label: diubah ? "Ubah Opini" : "Tulis Opini" },
    { id: "buku", label: "Daftar Buku" },
    { id: "tambah-buku", label: diubahBuku ? "Ubah Buku" : "Tambah Buku" },
    { id: "panduan", label: "Panduan" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-primary-900">
            Dashboard Admin
          </h1>
          <p className="mt-2 text-slate-600">
            Masuk sebagai {profil?.nama || profil?.email}. Opini dan katalog buku
            yang dikelola dari sini tampil di halaman publik tanpa mengubah GitHub.
          </p>
        </div>
        <button
          type="button"
          onClick={keluar}
          className="rounded-full border-2 border-primary-200 bg-white px-6 py-2.5 font-bold text-primary-800 transition hover:border-primary-400"
        >
          Keluar
        </button>
      </div>

      <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Menu dashboard">
        {tabTombol.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ${
              tab === t.id
                ? "border-primary-800 bg-primary-800 text-white shadow-md shadow-primary-900/20"
                : "border-primary-200 bg-white text-primary-800 shadow-sm hover:border-primary-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {pesan && (
        <p role="status" className="mt-5 rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-800">
          {pesan}
        </p>
      )}

      <div className="mt-7">
        {tab === "panduan" && <PanduanAdmin />}

        {tab === "tulis" && (
          <OpiniForm
            key={diubah?.id ?? "baru"}
            awal={diubah}
            onBatal={() => {
              setDiubah(null);
              setTab("daftar");
            }}
            onSelesai={async () => {
              setDiubah(null);
              setPesan("Opini tersimpan.");
              setTab("daftar");
              await muatDaftar();
            }}
          />
        )}

        {tab === "tambah-buku" && (
          <BukuForm
            key={diubahBuku?.id ?? "baru"}
            awal={diubahBuku}
            onBatal={() => {
              setDiubahBuku(null);
              setTab("buku");
            }}
            onSelesai={async () => {
              setDiubahBuku(null);
              setPesan("Buku tersimpan dan tampil di katalog publik /inventaris.");
              setTab("buku");
              await muatBuku();
            }}
          />
        )}

        {tab === "buku" &&
          (daftarBuku.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-primary-200 bg-krem p-8 text-center">
              <p className="font-bold text-primary-900">Belum ada buku di database.</p>
              <p className="mx-auto mt-2 max-w-xl leading-7 text-slate-600">
                Katalog lama 260 buku dari berkas tetap tampil di halaman publik.
                Buku baru yang ditambahkan dari sini bergabung di katalog yang sama.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDiubahBuku(null);
                  setTab("tambah-buku");
                }}
                className="mt-5 rounded-full bg-gold-400 px-7 py-3 font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:bg-gold-300"
              >
                Tambah Buku Pertama
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {daftarBuku.map((buku) => (
                <li
                  key={buku.id}
                  className="rounded-3xl border border-primary-100 bg-white p-5 shadow-[0_2px_16px_rgba(25,67,80,0.07)] sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-extrabold leading-snug text-primary-900">
                        {buku.judul}
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {[buku.penulis, buku.kategori, buku.penerbit, buku.tahun]
                          .filter(Boolean)
                          .join(" · ")}
                        {" · "}
                        {buku.jumlah_eksemplar} eksemplar
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                        buku.status === "Tersedia"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gold-100 text-gold-600"
                      }`}
                    >
                      {buku.status}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDiubahBuku(buku);
                        setTab("tambah-buku");
                      }}
                      className="rounded-full bg-primary-800 px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-700"
                    >
                      Ubah
                    </button>
                    <button
                      type="button"
                      onClick={() => alihkanStatusBuku(buku)}
                      className="rounded-full border-2 border-primary-200 bg-white px-5 py-2 text-sm font-bold text-primary-800 transition hover:border-primary-400"
                    >
                      {buku.status === "Tersedia" ? "Tandai Dipinjam" : "Tandai Tersedia"}
                    </button>
                    <Link
                      href="/inventaris"
                      className="rounded-full border-2 border-primary-200 bg-white px-5 py-2 text-sm font-bold text-primary-800 transition hover:border-primary-400"
                    >
                      Lihat Katalog Publik
                    </Link>
                    <button
                      type="button"
                      onClick={() => hapusBuku(buku)}
                      className="rounded-full border-2 border-red-200 bg-white px-5 py-2 text-sm font-bold text-red-700 transition hover:border-red-400"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ))}

        {tab === "daftar" &&
          (daftar.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-primary-200 bg-krem p-8 text-center">
              <p className="font-bold text-primary-900">Belum ada opini di database.</p>
              <p className="mx-auto mt-2 max-w-xl leading-7 text-slate-600">
                Dua opini lama dari berkas tetap tampil di halaman publik. Opini baru
                yang ditulis dari sini akan bergabung di halaman yang sama.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDiubah(null);
                  setTab("tulis");
                }}
                className="mt-5 rounded-full bg-gold-400 px-7 py-3 font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:bg-gold-300"
              >
                Tulis Opini Pertama
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {daftar.map((opini) => (
                <li
                  key={opini.id}
                  className="rounded-3xl border border-primary-100 bg-white p-5 shadow-[0_2px_16px_rgba(25,67,80,0.07)] sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-extrabold leading-snug text-primary-900">
                        {opini.judul}
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {opini.penulis} &middot; {opini.kategori} &middot;{" "}
                        {formatTanggal(opini.tanggal)} &middot; /opini/{opini.slug}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                        opini.status === "terbit"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gold-100 text-gold-600"
                      }`}
                    >
                      {opini.status}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDiubah(opini);
                        setTab("tulis");
                      }}
                      className="rounded-full bg-primary-800 px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-700"
                    >
                      Ubah
                    </button>
                    <button
                      type="button"
                      onClick={() => alihkanStatus(opini)}
                      className="rounded-full border-2 border-primary-200 bg-white px-5 py-2 text-sm font-bold text-primary-800 transition hover:border-primary-400"
                    >
                      {opini.status === "terbit" ? "Jadikan Draf" : "Terbitkan"}
                    </button>
                    {opini.status === "terbit" && (
                      <Link
                        href={`/opini/${opini.slug}`}
                        className="rounded-full border-2 border-primary-200 bg-white px-5 py-2 text-sm font-bold text-primary-800 transition hover:border-primary-400"
                      >
                        Lihat di Publik
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => hapus(opini)}
                      className="rounded-full border-2 border-red-200 bg-white px-5 py-2 text-sm font-bold text-red-700 transition hover:border-red-400"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ))}
      </div>
    </div>
  );
}

function KotakPesan({
  judul,
  children,
}: {
  judul: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-primary-100 bg-white p-8 text-center shadow-[0_2px_24px_rgba(25,67,80,0.08)]">
      <h1 className="text-2xl font-extrabold tracking-tight text-primary-900">{judul}</h1>
      <div className="mt-3 leading-7 text-slate-600">{children}</div>
    </div>
  );
}
