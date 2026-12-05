import type { Metadata } from "next";
import DaftarForm from "@/components/DaftarForm";

export const metadata: Metadata = {
  title: "Daftar",
  description: "Buat akun anggota LDK KALAM UPI.",
};

export default function Daftar() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-16 sm:px-6 md:py-24">
      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-kalam.svg" alt="Logo LDK KALAM UPI" width={64} height={64} className="mx-auto h-16 w-16" />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-primary-900">Daftar</h1>
        <p className="mt-2 text-base leading-7 text-slate-600">
          Buat akun anggota LDK KALAM UPI.
        </p>
      </div>
      <div className="mt-8 rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_24px_rgba(25,67,80,0.08)] sm:p-8">
        <DaftarForm />
      </div>
    </div>
  );
}
