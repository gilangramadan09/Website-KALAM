# Website LDK KALAM UPI

Website publik statis untuk LDK KALAM UPI (Lembaga Dakwah Kampus Kajian Islam Mahasiswa, Universitas Pendidikan Indonesia).
Dibangun dengan Next.js (App Router) + TypeScript + Tailwind CSS. Tanpa login, tanpa database, tanpa backend.

## Menjalankan secara lokal (5 langkah)

1. Pasang **Node.js 18.18 atau lebih baru** (disarankan versi LTS).
2. Buka terminal di folder proyek ini: `cd ldk-kalam-upi`
3. Pasang dependensi: `npm install`
4. Jalankan: `npm run dev`
5. Buka <http://localhost:3000> di browser.

Untuk mengecek hasil produksi: `npm run build` lalu `npm start`.

## Struktur folder

```
data/                  <- SEMUA konten yang sering berubah (edit di sini)
  site.ts              nama, alamat, medsos, LINK GOOGLE FORM
  beranda.ts           sekilas profil, kegiatan utama
  tentang.ts           sejarah, tujuan, program kerja besar, kegiatan rutinan
  visi-misi.ts         visi-misi jangka panjang (AD/ART) dan tahun ini
  struktur.ts          nama pengurus dan keterangan struktur organisasi
  dashboard.ts         total anggota, agenda, pengumuman
  buku.ts              katalog buku dan statusnya
  opini/index.ts       daftar artikel (judul, penulis, tanggal, kategori)
  opini/*.md           isi artikel (Markdown)
public/                favicon dan gambar placeholder (ganti dengan foto asli)
src/app/               halaman (/, /tentang, /visi-misi, /opini, /profil, /dashboard, /peminjaman)
src/components/        komponen UI ringan buatan sendiri
src/lib/               tipe data dan fungsi bantu
```

## Cara mengedit konten

| Yang ingin diubah | File |
| --- | --- |
| Link Google Form peminjaman | `data/site.ts` (`formPeminjamanUrl`) |
| Alamat dan media sosial | `data/site.ts` |
| Tambah/ganti artikel opini | buat file `.md` di `data/opini/`, lalu tambah entri di `data/opini/index.ts` |
| Daftar buku dan statusnya | `data/buku.ts` |
| Angka, agenda, pengumuman | `data/dashboard.ts` |
| Visi-misi tahun baru | `data/visi-misi.ts` (`visiMisiTahunIni`) |
| Nama pengurus | `data/struktur.ts` |
| Foto/ilustrasi | ganti file di `public/placeholder/` (atau tambah gambar baru) |

Konten bertanda `[CONTOH]` hanyalah placeholder dan perlu diganti.

## Deploy ke Vercel

1. Push proyek ini ke repositori GitHub.
2. Di vercel.com, pilih **Add New > Project**, lalu impor repositori tersebut.
3. Klik **Deploy**. Tidak perlu konfigurasi tambahan atau environment variable.

Setiap `git push` berikutnya akan memperbarui situs secara otomatis.
