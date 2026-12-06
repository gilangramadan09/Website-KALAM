// Pemutar video bersih (tanpa embel-embel Instagram): file video di-host di
// Google Drive KALAM, sampul berupa SVG berisi poster. Klik judul/tautan
// di bawah video membuka Reel aslinya di Instagram.
export default function VideoKalam({
  label,
  videoUrl,
  poster,
  instagramUrl,
}: {
  label: string;
  videoUrl: string;
  poster: string;
  instagramUrl: string;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_2px_16px_rgba(25,67,80,0.07)]">
      <h3 className="px-6 pt-5 text-xl font-extrabold tracking-tight text-primary-900">{label}</h3>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        className="mt-4 aspect-video w-full bg-black"
        controls
        preload="metadata"
        playsInline
        poster={poster}
      >
        <source src={videoUrl} type="video/mp4" />
        Browser Anda tidak mendukung pemutaran video.
      </video>
      <div className="p-6 pt-4">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-primary-800 hover:text-primary-900 hover:underline"
        >
          Lihat di Instagram &rarr;
        </a>
      </div>
    </article>
  );
}
