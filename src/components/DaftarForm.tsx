"use client";

import Link from "next/link";
import { useState } from "react";

const kelasInput =
  "mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-primary-700 focus:ring-2 focus:ring-primary-200";
const kelasLabel = "block text-sm font-bold text-primary-900";

export default function DaftarForm() {
  const [pesan, setPesan] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (data.get("password") !== data.get("passwordKonfirmasi")) {
          setPesan("Kata sandi dan konfirmasi kata sandi tidak sama.");
          return;
        }
        setPesan("Pendaftaran belum aktif — dashboard sedang disiapkan.");
      }}
    >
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
          autoComplete="new-password"
          placeholder="Ulangi kata sandi"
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
        className="mt-6 w-full rounded-full bg-gold-400 px-6 py-3.5 text-base font-bold text-primary-950 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-300"
      >
        Daftar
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
