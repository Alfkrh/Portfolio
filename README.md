# Portofolio Alif Fikri Hendriawan

Situs Next.js App Router berbahasa Indonesia dengan halaman karya statis, profil terbit yang disimpan dalam cache, dan dashboard pemilik di `/admin`.

## Menjalankan proyek

Gunakan Node.js 24 dan npm. Dari salinan baru, jalankan `npm ci --legacy-peer-deps`, lalu `npm run dev`. Buka [beranda](http://localhost:3000). Tanpa Supabase, beranda menggunakan `data/profile.ts` dan dashboard terkunci.

Untuk menguji build, jalankan `npm run lint`, `npm run build` dan `npm run start` dengan port 3000 bebas. Jalankan `npm test` di terminal kedua dengan Google Chrome terpasang. Untuk port lain, atur `TEST_URL` ke URL server lokal sebelum pengujian. Playwright memeriksa tautan kontak tanpa mengirim email.

## Mengaktifkan dashboard

1. Buat akun pemilik dengan email dan kata sandi di Supabase Auth. Salin User UID dari akun tersebut. Matikan pendaftaran publik jika hanya pemilik yang perlu masuk.
2. Di SQL Editor Supabase, buka salinan [schema.sql](supabase/schema.sql). Isi nilai `owner_id` di bagian `declare` dengan UID tadi. Biarkan pengecekan UUID nol tetap utuh. Jalankan seluruh skrip. Kebijakan RLS mengizinkan pembacaan publik hanya untuk baris `published`. Pastikan tidak ada kebijakan tambahan yang memberikan akses lebih luas.
3. Buat `.env.local` di root proyek dengan nilai milik proyek Supabase. Gunakan publishable key, jangan gunakan service role.

```dotenv
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_OWNER_ID=
```

4. Mulai ulang server lokal. Untuk Vercel, atur ketiga variabel sebelum build. Gunakan proyek Supabase terpisah untuk pratinjau supaya tes publikasi tidak menyentuh data produksi.
5. Buka [dashboard](http://localhost:3000/admin). Masuk, edit profil dan keahlian, pilih **Simpan Draf**, buka **Pratinjau** ponsel dan desktop, lalu **Terbitkan**. Gunakan **Lihat Website** untuk memeriksa versi terbaru. Pemilik dapat membuang draf dengan konfirmasi.

Satu baris JSON menyimpan seluruh profil dan urutan keahlian per versi. Server memeriksa UID melalui Supabase Auth pada setiap perubahan. Publikasi memeriksa kecocokan draf, menulis seluruh versi publik dalam satu operasi, lalu memperbarui cache. Hindari mengedit draf di dua tab secara bersamaan.

## Materi dan rilis

- Edit [data proyek](data/projects.json) dengan slug unik dan bidang sesuai [tipe Project](data/projects.ts). Masukkan nama alat yang sudah dikonfirmasi ke `tools`. Tambahkan `demo`, `repository`, atau `video` hanya jika tautannya boleh dipublikasikan. Build ulang untuk perubahan JSON.
- Ketiga gambar karya saat ini berupa ilustrasi. Ganti dengan bukti karya yang diizinkan, perbarui teks alternatif, keterangan contoh dan deskripsi proses. Untuk presensi, gunakan data contoh. Konfirmasi status Prime Fit dan materi video himpunan sebelum rilis.
- Kontak berasal dari CV. File unduhan di `public/cv-alif-fikri-hendriawan.pdf` mencakup informasi kontak pribadi. Periksa izin distribusi sebelum membuka situs ke publik.
- Di pratinjau Vercel, uji akses anonim, akun lain, akun pemilik, penyimpanan draf lintas sesi, gagal terbit saat offline, serta hasil publikasi di jendela privat. Uji juga aplikasi email pada perangkat target. Target PRD untuk uji pengguna adalah 4 dari 5 pengunjung menemukan karya dan membuka CV atau kontak dalam 60 detik.
- [Laporan verifikasi lokal](VERIFIKASI.md) mencantumkan cakupan dan keterbatasan pengujian.
