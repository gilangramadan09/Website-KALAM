import IslamicPattern from "@/components/IslamicPattern";

interface PageHeaderProps {
  judul: string;
  subjudul?: string;
}

export default function PageHeader({ judul, subjudul }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-primary-900 text-white">
      <IslamicPattern id="pola-header" className="text-gold-300 opacity-[0.07]" />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">{judul}</h1>
        <span className="mt-4 block h-1 w-14 rounded bg-gold-400" aria-hidden="true" />
        {subjudul && <p className="mt-4 max-w-2xl text-lg text-primary-100">{subjudul}</p>}
      </div>
    </section>
  );
}
