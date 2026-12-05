"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process(): void } };
  }
}

const EMBED_SRC = "https://www.instagram.com/embed.js";

// Embed resmi Instagram untuk satu Reel. Script embed.js dimuat sekali,
// lalu Embeds.process() mengubah blockquote menjadi kartu video.
// Kalau instagram.com tidak bisa dijangkau, yang tampil hanya tautan di dalam blockquote.
export default function InstagramReel({ judul, url }: { judul: string; url: string }) {
  useEffect(() => {
    const proses = () => window.instgrm?.Embeds.process();
    const ada = document.querySelector(`script[src="${EMBED_SRC}"]`);
    if (ada) {
      proses();
      return;
    }
    const s = document.createElement("script");
    s.src = EMBED_SRC;
    s.async = true;
    s.onload = proses;
    document.body.appendChild(s);
  }, [url]);

  return (
    <figure className="mx-auto w-full max-w-[540px]">
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{ background: "#fff", border: 0, borderRadius: 12, margin: 0, padding: 16 }}
      >
        <p className="text-base leading-7 text-slate-700">
          <a href={url} target="_blank" rel="noreferrer" className="font-bold text-primary-800 hover:underline">
            {judul}
          </a>
          <br />
          <span className="text-sm text-slate-500">Tonton video ini di Instagram @kalamupi</span>
        </p>
      </blockquote>
    </figure>
  );
}
