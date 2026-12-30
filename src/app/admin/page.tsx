import type { Metadata } from "next";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  description: "Dashboard khusus admin website LDK KALAM UPI untuk mengelola opini dan katalog buku.",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <AdminDashboard />
    </div>
  );
}
