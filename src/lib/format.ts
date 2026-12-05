// Format tanggal untuk tampilan (zona waktu WIB).

export function formatTanggal(iso: string): string {
  const tanggal = new Date(`${iso}T00:00:00+07:00`);
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

// Tanggal hari ini (WIB) dalam format YYYY-MM-DD.
export function hariIniWIB(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
}
