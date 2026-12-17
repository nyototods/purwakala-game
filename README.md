# Purwakala: Echoes of Time

Visual novel edukasi (portrait 9:16) di Museum Ranggawarsita. React 19 + Vite + Tailwind v4 + Motion + TypeScript.

```bash
npm install
npm run dev      # buka alamat yang muncul (http://localhost:5173)
npm run build    # hasil di dist/, bisa diunggah ke hosting statis
```

## Alur permainan

1. Menu utama (Mulai, Lanjutkan, Pengaturan, Daftar Pustaka)
2. **Intro**: foto pintu masuk `public/bg/pintu.webp`, maju dengan ketukan sampai perkenalan Nara selesai
3. **02-jalan.mp4** dan **03-jalan.mp4**: video jalan, teks Nara maju sendiri
4. **04-ruang-wayang.mp4**: masuk ruang wayang, lalu memudar ke foto ruang
5. Tiap wayang (10x): foto etalase museum (Box) → memudar ke cutout wayang → dialog → pertanyaan → kuis
6. Layar akhir

## Pasang video (WAJIB dilakukan sendiri)

Salin tiga file ke folder `public/videos/` dengan nama **persis** ini:

| File | Rencana durasi | Isi |
|---|---|---|
| `02-jalan.mp4` | ±36 detik | jalan 1 |
| `03-jalan.mp4` | ±15 detik | jalan 2 |
| `04-ruang-wayang.mp4` | ±8 detik | masuk ruang wayang, **akhiri dengan menghadap dinding etalase** |

- Format: MP4 H.264, 720x1280 (9:16), tanpa audio (`ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -crf 24 -preset veryfast -an -movflags +faststart out.mp4`).
- Kalau file belum ada, game menampilkan "Footage belum tersedia" + tombol **Lanjut tanpa video**, jadi alur tetap bisa dites.
- Server dev tidak perlu di-restart, cukup refresh halaman.
- Kalau mau ganti nama atau urutan, ubah `src/data/videos.ts`.

### Mengatur durasi video dan percakapan
Teks Nara saat jalan **dibagi rata mengikuti durasi videonya** (durasi video ÷ jumlah baris). Jadi:
- video dipercepat atau diperpanjang → game menyesuaikan sendiri, tidak error;
- kalau terasa kecepatan baca terlalu cepat, kurangi jumlah baris di `src/data/story.ts` (`walks[...].lines`) atau perpanjang videonya (jarak minimum 1,6 detik per baris, maksimum 9 detik).
- Game menunggu video selesai sebelum lanjut, jadi percakapan tidak pernah memotong video.

## Mengganti isi

| Mau ubah | Berkas |
|---|---|
| Dialog intro, jalan, ending | `src/data/story.ts` |
| Dialog, pertanyaan, kuis 10 wayang | `src/data/wayang.ts` |
| Daftar Pustaka | `src/data/credits.ts` (cari tulisan "lengkapi") |
| Nara (5 ekspresi) | timpa `public/nara/*.webp` (kanvas 1300x2000, kaki di tepi bawah tengah) |
| Wayang dan foto etalase | `public/wayang/<nama>.webp` dan `<nama>-box.webp` |
| Wayang menghadap salah arah | `flip: true` atau hapus di `src/data/wayang.ts` |
| Foto ruang, pintu, latar desktop | `public/bg/` |
| Frame dialog/pilihan/tombol dari Figma | `public/ui/`, ukuran irisan di `src/styles/globals.css` (`.frame-*`) |
| Voice over | taruh di `public/voice/`, isi `voice: '/voice/x.mp3'` pada baris dialog |

Foto ruang bergeser kiri/tengah/kanan: etalase 1-3, 4-6, 7-10 (fungsi `roomSection` di `wayang.ts`).

## Kontrol
Ketuk atau Space/Enter = lanjut, `A` = Auto, `Esc` = jeda.
