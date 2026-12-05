import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Hijau tua (warna utama)
        primary: {
          50: "#f0f7f3",
          100: "#dcede3",
          200: "#b9dbc8",
          300: "#8bc2a4",
          400: "#57a37b",
          500: "#348660",
          600: "#256b4c",
          700: "#1d563e",
          800: "#174432",
          900: "#0f3324",
          950: "#082017",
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
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: ["ui-serif", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
