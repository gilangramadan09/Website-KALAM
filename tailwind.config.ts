import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Teal gelap (warna utama). Base colour #194350 di 800.
        primary: {
          50: "#f0f8f9",
          100: "#dcecee",
          200: "#bcdcdc",
          300: "#8ec2c7",
          400: "#5aa2a9",
          500: "#37848d",
          600: "#276b75",
          700: "#1f5761",
          800: "#194350",
          900: "#122f3a",
          950: "#0a1e26",
        },
        // Emas (aksen, dipakai secukupnya)
        gold: {
          50: "#fbf7e8",
          100: "#f5ecc6",
          200: "#ecd98f",
          300: "#e0c05a",
          400: "#d4a93a",
          500: "#b8892a",
          600: "#966a22",
        },
        krem: "#faf8f2",
      },
      fontFamily: {
        // Montserrat (dimuat lewat next/font/google di layout.tsx)
        // dipakai untuk body maupun heading.
        sans: [
          "var(--font-montserrat)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
