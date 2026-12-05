import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-7xl font-extrabold tracking-tight text-gold-500">404</p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-primary-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-lg text-slate-600">
        Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.
      </p>
      <div className="mt-8">
        <Button href="/">Kembali ke Beranda</Button>
      </div>
    </section>
  );
}
