"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";

const kelasInput =
  "mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-primary-700 focus:ring-2 focus:ring-primary-200";
const kelasLabel = "block text-sm font-bold text-primary-900";

export default function LoginForm() {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [proses, setProses] = useState(false);

  async function masuk(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const supabase = supabaseBrowser();
    if (!supabase) {
      setPesan("Database admin belum terhubung. Hubungi pengelola website.");
      return;
    }
    const data = new FormData(e.currentTarget);
    setProses(true);
    setPesan("");
    const { error } = await supabase.auth.signInWithPassword({
      email: String(data.get("email") ?? "").trim(),
      password: String(data.get("password") ?? ""),
    });
    setProses(false);
    if (error) {
      setPesan(
        error.message.toLowerCase().includes("email not confirmed")
          ? "Email belum diverifikasi. Buka tautan verifikasi di email kamu, lalu masuk lagi."
          : "Email atau kata sandi tidak cocok. Periksa lagi, ya.",
      );
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={masuk}>
      <div>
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
          autoComplete="current-password"
          placeholder="Masukkan kata sandi"
          className={kelasInput}
        />
      </div>
      {pesan && (
        <p role="status" className="mt-5 rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-800">
          {pesan}
        </p>
      )}
      <button
        type="submit"
        disabled={proses}
        className="mt-6 w-full rounded-full bg-gold-400 px-6 py-3.5 text-base font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {proses ? "Sedang masuk…" : "Masuk"}
      </button>
      <p className="mt-5 text-center text-sm text-slate-600">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-bold text-primary-800 hover:underline">
          Daftar
        </Link>
      </p>
    </form>
  );
}
