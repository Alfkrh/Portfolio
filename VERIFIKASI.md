# Verifikasi lokal portofolio

Build produksi, TypeScript, ESLint dan delapan skenario Chrome lulus. [Tes Playwright](tests/portfolio.spec.ts) menggunakan halaman publik dan memeriksa bahwa editor tidak terlihat tanpa sesi. Pemeriksaan dashboard menggunakan simulasi lokal sementara untuk API Auth dan penyimpanan. Kebijakan SQL juga diuji dengan PostgreSQL lokal PGlite menggunakan peran anon, authenticated dan identitas simulasi.

**Batas pengujian** meliputi Supabase asli, Vercel, aplikasi email sistem, pembaca layar, audit Lighthouse, dan uji pengguna. Semua ini belum diuji. Status PASS di bawah berlaku pada cakupan lokal.

## Interaksi

- PASS · Tab menyorot tautan lewati. Enter menuju proyek. Nama dan Ke atas kembali ke beranda.
- PASS · Menu ponsel terbuka dan tertutup dengan Escape atau pilihan bagian. Kelima tujuan navigasi masuk viewport pada 360, 768 dan 1440 piksel.
- PASS · Lihat Proyek menuju daftar. Ketiga Lihat Detail membuka URL langsung, bisa dimuat ulang dan Kembali ke Proyek mengarah ke daftar. Satu data uji tambahan menghasilkan kartu dan halaman saat build percobaan, lalu dihapus.
- PASS · Slug asing mengembalikan HTTP 404. Kembali ke Beranda membuka halaman utama.
- PASS · Unduh CV menghasilkan PDF identik dengan sumber dua halaman. Salin email mengisi clipboard. Klik Kirim Email, GitHub dan LinkedIn diperiksa sampai tujuan tautan, dengan navigasi eksternal dicegah.
- PASS · Hover menaikkan kartu 4 piksel. Mode pengurangan gerakan mematikan pergeseran dan efek ketik. Tautan detail juga berfungsi tanpa JavaScript.
- PASS · Tanpa konfigurasi, admin terkunci. Dalam simulasi, akun lain ditolak, pemilik masuk, keluar lalu bisa membuka draf yang sama. PostgreSQL membatasi baca draf dan tulis hanya ke UID pemilik.
- PASS · Bio kosong dan duplikat beda kapital menonaktifkan penyimpanan. Tambah, ubah, naik, turun, hapus dengan konfirmasi, simpan draf, pratinjau ponsel dan desktop diuji. Draf belum mengubah beranda.
- PASS · Terbitkan saat offline memberi galat jaringan yang disengaja dan mempertahankan isian. Percobaan ulang memperbarui bio dan daftar keahlian di jendela terpisah. Buang Draf meminta konfirmasi. Lihat Website menampilkan hasil baru di tab terpisah.

## Antislop 1 · Pemeriksaan wajib

- PASS R-02 · Salinan antarmuka berbahasa Indonesia, tanpa tanda pisah panjang.
- PASS R-03 · Lebar dokumen sama dengan viewport pada tiga ukuran di beranda dan detail.
- PASS R-17 · Tanggal pengalaman bersumber dari CV. Data dalam gambar diberi keterangan contoh.
- PASS R-18 · Tidak ada testimoni.
- PASS R-23 · Pemilik menyetujui simpul abstrak dan tiga ilustrasi contoh. Navigasi mengikuti PRD.
- PASS R-24 · Seluruh bagian tujuan navigasi tersedia.
- PASS R-25 · Rasio teks tombol utama 12,38:1. Teks sekunder di panel 8,74:1. Teks utama di panel 14,84:1.
- PASS R-26 · Pemeriksaan interaksi tercatat di atas. Tautan opsional yang kosong tidak dirender.
- PASS R-27 · Ada status profil kosong, proses autentikasi dan penyimpanan, galat halaman serta percobaan ulang.
- PASS R-28 · Tidak ada FAQ.
- PASS R-32 · Tautan dan tombol native, garis fokus sian 2 piksel dan Escape untuk menu.
- PASS R-33 · Komponen dan CSS diubah langsung di sumber.
- PASS R-34 · Satu tema gelap sesuai arahan PRD.
- PASS R-35 · Build produksi dan pengujian interaksi lokal tercatat di atas. Tidak ada galat konsol pada alur publik normal.
- PASS R-36 · Tidak ada klaim performa, pelanggan atau keamanan yang tidak terukur.
- PASS R-37 · Arah Dark Futuristic ditentukan sebelum implementasi.
- PASS R-38 · Proyek video berasal dari pengalaman organisasi di CV. Alat dan cuplikan yang belum diketahui ditandai.
- PASS R-39 · Dokumen memakai lang id, landmark, nama aksesibel, kontrol native, status tombol dan pengurangan gerakan.
- PASS R-40 · Gambar memiliki dimensi. Ilustrasi utama WebP lokal dimuat dengan prioritas tinggi. Font dilayani secara lokal.

## Antislop 2 · Alasan visual

- PASS R-01 · Gradasi ungu mempertegas batas ilustrasi dan menjaga area baca gelap.
- PASS R-04 · Ikon kode, pena dan film mewakili tiga bidang. Ikon tindakan mengikuti fungsi tombol.
- PASS R-06 · Space Grotesk menonjolkan bentuk nama. Inter menjaga keterbacaan paragraf dan formulir.
- PASS R-07 · Kisi hanya di area ilustrasi untuk menghubungkan motif dengan bidang desain antarmuka.
- PASS R-08 · Panah turun menuju bagian halaman, panah diagonal menandai tujuan baru.
- PASS R-09 · Bidang karya berupa teks sederhana tanpa label kapsul.
- PASS R-10 · Tidak ada lapisan kaca di area isi.
- PASS R-12 · Bayangan menu memisahkannya dari konten yang tertutup.
- PASS R-13 · Cahaya sian menandai aksi utama sesuai PRD.
- PASS R-14 · Kartu setara mempermudah perbandingan tiga bidang karya.
- PASS R-19 · Kemunculan sekali memandu pembaca ke bagian baru. Animasi ketik berakhir dalam 1,7 detik.
- PASS R-22 · Simpul tiga lengkung mewakili tiga keahlian. Ilustrasi karya mengikuti konteks masing-masing.

## Antislop 3 · Komposisi

- PASS · ENERGY 3, RHYTHM 2, MOTION 2 sesuai arahan awal.
- PASS · Komposisi berganti dari nama dan ilustrasi ke galeri, lalu bio dan riwayat dua kolom.
- PASS · Nama menjadi fokus pertama. Setiap halaman detail berpusat pada satu karya.
- PASS · Ruang antarbagian dan garis pemisah menandai pergantian topik.
- PASS · Aksen sian menuntun ke aksi utama.
- PASS · Motif tiga bidang berulang pada simpul, label bidang dan karya.
- PASS · Sasaran perekrut dan calon klien ditetapkan sebelum desain.

## Antislop 4 · Konsistensi

- PASS C-1 · Tipografi, warna dan urutan konten mengikuti PRD.
- PASS C-2 · Perilaku kontrol dicatat dalam bagian interaksi.
- PASS C-3 · Setiap bagian membantu menilai karya atau menghubungi pemilik.
- PASS C-4 · Navigasi diuji pada tiga ukuran, konten tetap terlihat tanpa animasi.
- PASS C-5 · Sumber informasi pribadi adalah CV dan PRD.
- PASS R-05 · Galeri berisi studi kasus dengan URL sendiri, diikuti pengalaman dan kontak.
- PASS R-11 · Radius tombol 9 piksel dan kartu 16 piksel.
- PASS R-15 · Tindakan spesifik mencakup Lihat Proyek, Unduh CV, Kirim Email dan Simpan Draf.
- PASS R-16 · Teks berfokus pada pekerjaan dan kontribusi.
- PASS R-20 · Nama dua baris dan simpul tiga bidang membangun identitas halaman.
- PASS R-21 · Tema gelap dipilih dalam PRD.
- PASS R-29 · Biru gelap, sian, ungu dan netral membentuk palet. Ilustrasi karya mempertahankan warna sendiri.
- PASS R-30 · Ilustrasi dan komposisi dibuat untuk portofolio ini.
- PASS R-31 · Alasan pilihan utama tercatat di bagian visual dan komposisi.
