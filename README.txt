DRAFT VIDEO ULANG TAHUN - MONOKROM / TULUS

VIDEO HYPERFRAMES TERBARU, TANPA MUSIK
Output terbaru dengan tipografi scrapbook: out/cala-scrapbook-tanpa-musik.mp4.
Video sebelumnya: out/cala-ulang-tahun-tanpa-musik.mp4.
Durasi tepat 60 detik, 1080 x 1920 (9:16), 60 fps, H.264, tanpa jalur audio.
Foto dan naskah menggunakan versi HTML yang telah disetujui.
index.html menjadi komposisi Hyperframes dan memakai renderer scroll.html dalam mode video.
Catatan render dan pemeriksaan: HYPERFRAMES-REVIEW.md.
Verifikasi ulang file video: node verify-hyperframes.cjs.

HTML YANG MENGIKUTI SCROLL
Buka scroll.html di browser. CSS dan JavaScript sudah berada di dalam satu file.
Gulir ke bawah untuk maju, ke atas untuk mundur. Kecepatan mengikuti posisi scroll.
Preferensi gerak minimal pada browser menampilkan semua cerita sebagai halaman biasa.
Tombol Ulang dari awal muncul di akhir cerita.
Untuk personalisasi nama, ubah CONFIG.recipient pada awal script.
Seluruh 19 foto ada di public/photos; urutan dan titik fokus diatur pada photoStory.
Sepuluh bingkai menampilkan sepuluh foto utama dan sembilan foto pendamping yang berganti lembut.
Foto 1 membuka cerita dan foto 19 menjadi penutup.
Mode baca otomatis menampilkan seluruh 19 foto sebagai galeri.
Ekstrak seluruh ZIP agar scroll.html dan folder public/photos tetap berdampingan.
Gambar yang gagal dimuat tetap memiliki foto cadangan atau placeholder.
Nama di HTML: Muhammad Cala Sahabi, ditata menjadi dua baris di penutup.
Audio HTML: public/monokrom-60s.mp3, potongan 00:37-01:37 dari MP3 pengguna.
Putar cerita menjalankan musik dan scroll otomatis selama satu menit. Scroll manual menjeda musik.
Di mode baca, musik bisa diputar tanpa scroll otomatis. Tab yang disembunyikan menjeda musik.
Preview lokal memakai serve-preview.py agar perpindahan posisi audio didukung melalui HTTP byte ranges.
Paket HTML terbaru: out/ulang-tahun-cala-musik.zip.
Caption foto, label atas dan tombol mode baca sudah dihapus. Tujuh adegan memakai naskah yang telah disetujui.
Adegan 5 dan 6 berbahasa Inggris. Penutup: Selamat ulang tahun, Muhammad Cala Sahabi. We love you.
Catatan pemeriksaan: SCROLL-CHECKS.txt. Arah desain: SCROLL-DESIGN.md.

VERSI MP4 PORTRAIT LAMA (BELUM MEMAKAI FOTO DAN AUDIO HTML TERBARU)
Output: out/monokrom-birthday-portrait.mp4
Durasi 60 detik, 1080 x 1920 (9:16), 60 fps.
Foto yang sama berpindah posisi antar-komposisi dengan transisi 2,5 detik.
Gerakan memakai easing quintic, drift kamera, parallax foto, dan teks per baris.
Warna latar mengalir menuju merah pada reff, lalu kembali ke warna kertas.
Foto dan audio masih placeholder / belum disediakan pengguna.
Render: npm run render:portrait
Render dengan aset lokal: npm run render:portrait -- --props=props.json
Cek kelancaran koordinat foto: node verify-motion.mjs

Durasi: 60 detik. Format: horizontal 1280 x 720, 24 fps.
Bagian lagu pilihan: sekitar 00:37 sampai 01:37 versi album.
Mencakup kenangan awal, bagian ulang tahun, reff terima kasih, dan jeda musik.
Penanda ini acuan awal; intro versi music video dapat berbeda.
Acuan waktu: https://www.lyricdown.com/lrc/tulus-monokrom-9078460

Draft MP4 ini sengaja tanpa audio dan memakai placeholder foto.
Tulisan yang terlihat adalah ucapan orisinal, bukan lirik lagu.
Sinkronisasi kata per kata baru dapat dikerjakan setelah file audio dan lirik tersedia.

ALUR
00:00 - 00:07  Pembuka, foto masa kecil dan tawa kecil.
00:07 - 00:11.5  Filmstrip kenangan.
00:11.5 - 00:21.5  Foto rumah, keluarga, dan hari yang seru.
00:21.5 - 00:32  Momen favorit dan perayaan.
00:32 - 00:42  Sahabat, jalan-jalan, dan senyum.
00:42 - 00:52.5  Harapan untuk tahun yang baru.
00:52.5 - 01:00  Foto utama, nama, dan ucapan ulang tahun.

MENGGANTI ASET
Letakkan 10 foto di folder public dengan nama photo-01.jpg sampai photo-10.jpg.
Foto 10 adalah foto utama untuk penutup. Foto boleh digunakan ulang pada beberapa adegan.
Letakkan audio yang disediakan pengguna di public/monokrom.mp3.
Untuk nama dan audio, buat props.json:
{"recipient":"Nama Penerima","withAudio":true,"audioStart":37}
Lalu jalankan npm run render -- --props=props.json
Jika potongan audio yang diberikan sudah tepat 60 detik, gunakan audioStart: 0.

PREVIEW DAN RENDER
npm install
npm run studio
npm run render

Belum dipersonalisasi: nama, umur, foto, relasi pemberi ucapan, audio, dan lirik.
