"use client";

import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";

const kelasInput =
  "mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-primary-700 focus:ring-2 focus:ring-primary-200";
const kelasLabel = "block text-sm font-bold text-primary-900";

export default function DaftarForm() {
  const [pesan, setPesan] = useState("");
  const [berhasil, setBerhasil] = useState(false);
  const [proses, setProses] = useState(false);

  async function daftar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formulir = e.currentTarget;
    const data = new FormData(formulir);
    const kataSandi = String(data.get("password") ?? "");
    if (kataSandi !== String(data.get("passwordKonfirmasi") ?? "")) {
      setBerhasil(false);
      setPesan("Kata sandi dan konfirmasi kata sandi tidak sama.");
      return;
    }
    if (kataSandi.length < 8) {
      setBerhasil(false);
      setPesan("Kata sandi minimal 8 karakter.");
      return;
    }
    const supabase = supabaseBrowser();
    if (!supabase) {
      setBerhasil(false);
      setPesan("Database admin belum terhubung. Hubungi pengelola website.");
      return;
    }
    setProses(true);
    setPesan("");
    const { data: hasil, error } = await supabase.auth.signUp({
      email: String(data.get("email") ?? "").trim(),
      password: kataSandi,
      options: {
        data: { nama: String(data.get("nama") ?? "").trim() },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });
    setProses(false);
    if (error) {
      setBerhasil(false);
      setPesan(
        error.message.toLowerCase().includes("already")
          ? "Email ini sudah terdaftar. Silakan masuk lewat halaman Masuk."
          : `Pendaftaran gagal: ${error.message}`,
      );
      return;
    }
    setBerhasil(true);
    setPesan(
      hasil.session
        ? "Akun dibuat dan berstatus menunggu persetujuan admin. Dashboard terbuka sesudah akunmu disetujui."
        : "Akun dibuat. Buka tautan verifikasi di email kamu, lalu tunggu persetujuan admin sebelum dashboard bisa dibuka.",
    );
    formulir.reset();
  }

  return (
    <form onSubmit={daftar}>
      <div>
        <label htmlFor="nama" className={kelasLabel}>
          Nama Lengkap
        </label>
        <input
          id="nama"
          name="nama"
          type="text"
          required
          autoComplete="name"
          placeholder="Nama lengkap"
          className={kelasInput}
        />
      </div>
      <div className="mt-5">
        <label htmlFor="email" className={kelasLabel}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nama@upi.edu"
          className={kelasInput}
        />
      </div>
      <div className="mt-5">
        <label htmlFor="password" className={kelasLabel}>
          Kata Sandi
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Minimal 8 karakter"
          className={kelasInput}
        />
      </div>
      <div className="mt-5">
        <label htmlFor="passwordKonfirmasi" className={kelasLabel}>
          Konfirmasi Kata Sandi
        </label>
        <input
          id="passwordKonfirmasi"
          name="passwordKonfirmasi"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Ulangi kata sandi"
          className={kelasInput}
        />
      </div>
      {pesan && (
        <p
          role="status"
          className={`mt-5 rounded-xl px-4 py-3 text-sm font-semibold ${
            berhasil ? "bg-emerald-50 text-emerald-800" : "bg-primary-50 text-primary-800"
          }`}
        >
          {pesan}
        </p>
      )}
      <button
        type="submit"
        disabled={proses}
        className="mt-6 w-full rounded-full bg-gold-400 px-6 py-3.5 text-base font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {proses ? "Sedang mendaftar…" : "Daftar"}
      </button>
      <p className="mt-5 text-center text-sm text-slate-600">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-bold text-primary-800 hover:underline">
          Masuk
        </Link>
      </p>
    </form>
  );
}
