// Ornamen bintang segi delapan yang berulang. Ringan (SVG murni), hanya dekorasi.
// Warna mengikuti `currentColor`, atur lewat className (misal: text-gold-300 opacity-10).

interface IslamicPatternProps {
  id?: string;
  className?: string;
}

export default function IslamicPattern({ id = "pola-kalam", className = "" }: IslamicPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="20" y="20" width="40" height="40" />
            <path d="M40 11.7 L68.3 40 L40 68.3 L11.7 40 Z" />
            <circle cx="40" cy="40" r="6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
