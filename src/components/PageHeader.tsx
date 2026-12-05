import IslamicPattern from "@/components/IslamicPattern";

interface PageHeaderProps {
  judul: string;
  subjudul?: string;
}

export default function PageHeader({ judul, subjudul }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-primary-900 text-white">
      <IslamicPattern id="pola-header" className="text-gold-300 opacity-[0.08]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">{judul}</h1>
        <span className="mt-5 block h-1.5 w-16 rounded-full bg-gold-400" aria-hidden="true" />
        {subjudul && <p className="mt-5 max-w-2xl text-lg leading-8 text-primary-100">{subjudul}</p>}
      </div>
    </section>
  );
}
