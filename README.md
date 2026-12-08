# Ulang tahun Muhammad Cala Sahabi

Cerita foto portrait 9:16 dengan tujuh adegan, 19 foto, dan animasi yang mengikuti scroll. Naskah Indonesia dan Inggris memakai versi yang telah disetujui.

Beberapa kata memakai potongan kertas dengan font tulisan tangan, mesin tik, dan serif. Font Caveat dan Special Elite disimpan di `public/fonts/` beserta teks lisensinya.

## Membuka cerita

Jalankan dengan Python 3:

```sh
python serve-preview.py --port 59023
```

Buka [scroll.html](http://127.0.0.1:59023/scroll.html). Gulir untuk mengatur perjalanan cerita, atau tekan **Putar cerita** untuk musik dan animasi otomatis. Preferensi reduced motion menampilkan galeri tanpa gerakan.

File `public/monokrom-60s.mp3` dipakai oleh halaman interaktif. Foto asli berada di `public/photos/`.

## Render Hyperframes tanpa audio

`index.html` adalah komposisi video Hyperframes. Komposisi memakai renderer yang sama dengan halaman scroll, memenuhi frame, dan menghilangkan tombol, indikator scroll, serta audio.

Dengan Node.js 22.19 atau lebih baru, FFmpeg dan FFprobe yang tersedia di PATH:

```sh
npx --yes hyperframes@0.10.18 render --output out/cala-scrapbook-tanpa-musik.mp4 --fps 60 --quality delivery --workers 1 --low-memory-mode
```

Hasil: MP4 H.264, tepat 60 detik, 1080 × 1920, 60 fps, tanpa jalur audio. Hasil render dan cache tidak disimpan di Git.

## Pemeriksaan

```sh
node verify-photo-story.cjs
npx --yes hyperframes@0.10.18 lint --json
```

`SCROLL-DESIGN.md`, `SCROLL-CHECKS.txt`, dan `HYPERFRAMES-REVIEW.md` mencatat keputusan desain serta hasil pemeriksaan. Folder `src/` dan perintah Remotion pada `package.json` menyimpan draft video sebelumnya; komposisi terbaru memakai `index.html` dan `scroll.html`.
