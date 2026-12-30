const langkah = [
  {
    judul: "1. Tulis opini baru",
    isi: "Buka tab Tulis Opini, isi judul, penulis, kategori, ringkasan, dan isi tulisan. Slug (alamat URL) terisi otomatis dari judul, boleh diubah asal huruf kecil dan tanda hubung saja.",
  },
  {
    judul: "2. Unggah gambar sampul",
    isi: "Pilih berkas gambar (JPG, PNG, WebP, GIF, atau SVG, maksimal 5 MB). Gambar tersimpan di database dan langsung tampil di kartu opini. Boleh juga menempel URL gambar yang sudah ada.",
  },
  {
    judul: "3. Simpan sebagai draf dulu",
    isi: "Status Draf artinya tulisan hanya terlihat admin di dashboard ini. Periksa lagi ejaan, nama penulis, dan sumber kutipan sebelum diterbitkan.",
  },
  {
    judul: "4. Terbitkan",
    isi: "Ubah status menjadi Terbit lalu simpan. Opini tampil di halaman publik /opini paling lambat 60 detik sesudahnya, tanpa perlu mengubah GitHub atau deploy ulang.",
  },
  {
    judul: "5. Ubah atau hapus",
    isi: "Dari tab Daftar Opini, tombol Ubah membuka kembali formulirnya. Tombol Hapus meminta konfirmasi dulu dan tidak bisa dibatalkan. Mengubah status Terbit menjadi Draf menarik opini dari halaman publik.",
  },
];

const formatIsi: [string, string][] = [
  ["Paragraf baru", "Pisahkan dengan satu baris kosong."],
  ["Subjudul", "## Judul Bagian"],
  ["Tebal / miring", "**tebal** dan *miring*"],
  ["Kutipan", "> Isi kutipan — Nama Sumber"],
  ["Daftar", "- butir pertama\n- butir kedua"],
  ["Tautan", "[teks tautan](https://contoh.id)"],
  ["Gambar di dalam isi", "![keterangan gambar](URL gambar)"],
];

export default function PanduanAdmin() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_24px_rgba(25,67,80,0.08)] sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-primary-900">
          Panduan Mengelola Opini
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Dashboard ini khusus admin website. Dari sini opini dan katalog buku bisa
          ditambah dan diubah langsung ke halaman publik, tanpa membuka GitHub. Dua
          opini lama dari berkas (Haazim Zubair dan Prof. Dr. Eka Cahya Prima) serta
          katalog lama 260 buku tetap tampil di halaman publik dan tidak dikelola
          dari sini; yang baru dari dashboard bergabung di halaman yang sama.
        </p>
        <ol className="mt-6 space-y-5">
          {langkah.map((l) => (
            <li key={l.judul}>
              <h3 className="font-bold text-primary-900">{l.judul}</h3>
              <p className="mt-1 max-w-3xl leading-7 text-slate-600">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_24px_rgba(25,67,80,0.08)] sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-primary-900">
          Panduan Katalog Buku
        </h2>
        <ol className="mt-5 space-y-5">
          <li>
            <h3 className="font-bold text-primary-900">1. Periksa katalog dulu</h3>
            <p className="mt-1 max-w-3xl leading-7 text-slate-600">
              Cari judulnya di halaman publik /inventaris. Katalog lama 260 buku sudah
              ada di sana, jadi jangan sampai judul yang sama tercatat dua kali.
            </p>
          </li>
          <li>
            <h3 className="font-bold text-primary-900">2. Tambah buku</h3>
            <p className="mt-1 max-w-3xl leading-7 text-slate-600">
              Buka tab Tambah Buku, isi judul, penulis, kategori, penerbit, tahun,
              jumlah eksemplar, dan deskripsi singkat. Kategori mengikuti katalog
              lama; kategori baru boleh ditulis di kolomnya dan otomatis muncul
              sebagai tombol filter.
            </p>
          </li>
          <li>
            <h3 className="font-bold text-primary-900">3. Unggah sampul</h3>
            <p className="mt-1 max-w-3xl leading-7 text-slate-600">
              Pilih berkas gambar sampul (maksimal 5 MB) atau tempel URL-nya. Tanpa
              sampul pun tidak apa-apa, kartu buku memakai blok teal berpola seperti
              katalog lama.
            </p>
          </li>
          <li>
            <h3 className="font-bold text-primary-900">4. Status dan jumlah</h3>
            <p className="mt-1 max-w-3xl leading-7 text-slate-600">
              Status Tersedia berarti bisa dipinjam, Dipinjam berarti sedang keluar.
              Dari tab Daftar Buku status bisa diganti satu klik, dan buku bisa
              diubah atau dihapus (dengan konfirmasi). Buku yang disimpan tampil di
              katalog publik paling lambat 60 detik sesudahnya.
            </p>
          </li>
        </ol>
      </section>

      <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_24px_rgba(25,67,80,0.08)] sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-primary-900">
          Format Isi Tulisan (Markdown)
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Kolom isi memakai format Markdown sederhana. Tulis seperti biasa, tambahkan
          tanda berikut hanya bila perlu:
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-primary-100 text-primary-900">
                <th className="py-2 pr-4 font-bold">Keperluan</th>
                <th className="py-2 font-bold">Cara menulis</th>
              </tr>
            </thead>
            <tbody>
              {formatIsi.map(([keperluan, cara]) => (
                <tr key={keperluan} className="border-b border-primary-50 align-top">
                  <td className="py-2.5 pr-4 font-semibold text-slate-700">{keperluan}</td>
                  <td className="whitespace-pre-line py-2.5 font-mono text-[13px] text-slate-600">
                    {cara}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 rounded-2xl bg-krem p-5 text-sm leading-7 text-slate-700">
          <p className="font-bold text-primary-900">Perlu diingat</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Slug harus unik. Jangan memakai slug dua opini lama dari berkas.</li>
            <li>Kategori yang belum punya opini terbit tidak tampil sebagai tombol di halaman publik.</li>
            <li>Akun admin baru yang mendaftar berstatus menunggu; persetujuan dilakukan pengelola database.</li>
            <li>Jangan membagikan kata sandi admin. Setiap admin memakai akunnya sendiri.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
