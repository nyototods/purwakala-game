# Purwakala: Echoes of Time

Visual novel edukasi (portrait 9:16, mobile-first) tentang 10 wayang suket di Museum Ranggawarsita, Semarang. Tugas mata kuliah Design Method (DKV). Deadline: Jumat 2026-12-19. Pemilik proyek menulis santai dalam bahasa Indonesia; balas dalam bahasa Indonesia, jujur, tanpa pujian kosong, dan bilang kalau tidak setuju.

## Stack
TypeScript, React 19, Vite, Tailwind v4, Motion (`motion/react`), Lucide. Tanpa backend; progres di localStorage (`nara.progress.v3`, `nara.settings.v1`).
Perintah: `npm run dev`, `npm run build` (menjalankan `tsc --noEmit` dulu).

## Alur
Menu (Mulai, Lanjutkan, Pengaturan, Daftar Pustaka) → intro foto pintu → video `02-jalan.mp4` dan `03-jalan.mp4` (teks maju sendiri sesuai durasi video) → `04-ruang-wayang.mp4` → foto ruang `room.webp` → untuk tiap wayang: foto etalase (Box) → transisi halus ke cutout → dialog → pertanyaan → kuis → ending.
Fase di `src/hooks/useGameState.ts`: menu, intro, walk, arrive, box, talk, ask, answer, quiz, ending.
Desktop: panggung tetap 9:16 di tengah, sisi diisi `public/bg/desktop.webp`; menu boleh lebar penuh.

## Aturan yang sudah diputuskan pemilik (jangan diubah tanpa tanya)
- Frame UI (kotak dialog, pilihan, tombol, logo, ikon) didesain pemilik di Figma. Jangan didesain ulang; hanya isi teks dan atur ukuran lewat `.frame-*` di `src/styles/globals.css`.
- Kuis: frame pilihan sama, tanpa warna tambahan; hanya ikon berubah (chat → ✓ / ✗), pilihan yang tidak dipilih diredupkan.
- Latar saat ngobrol dengan wayang satu foto yang bergeser (kiri, tengah, kanan), tidak ganti-ganti. Setiap pergantian scene harus smooth.
- Nara = nama pemandu. Gambar Nara sekarang SEMENTARA (pemilik masih membuat versi vektor). Ganti dengan menimpa `public/nara/*.webp` (kanvas 1300x2000, kaki di tengah bawah).
- Video tidak ada di repo (terlalu besar). Pemilik menaruhnya sendiri di `public/videos/` (lihat README).
- Tidak ada layar Credits; hanya Daftar Pustaka.

## Aturan konten (fakta wayang)
- Label museum = sumber utama. Pakai "menurut label museum" untuk klaim yang hanya dari label; kalau ada versi lain, tulis "versi lain".
- Dialog wayang adalah adaptasi kreatif, bukan kutipan lakon (sudah ada catatannya di Daftar Pustaka).
- Jangan mengarang fakta. Jika tidak yakin, tandai di `docs/` atau beri komentar `// TODO verifikasi`, jangan ditulis seolah pasti.
- Slot 003 (Karna) adalah tokoh pelengkap; foto etalasenya papan umum wayang suket. Urutan etalase diasumsikan sesuai katalog.
- Catatan lengkap ada di `docs/` (label museum, database wayang v2, daftar pustaka v2, timing video).

## Di mana mengubah apa
- `src/data/story.ts` intro, jalan, ending · `src/data/wayang.ts` dialog, pertanyaan, kuis, `flip` arah wayang · `src/data/credits.ts` Daftar Pustaka (cari "lengkapi") · `src/data/videos.ts` nama file video · `src/data/catatan.ts` isi Catatan Nara (terbuka sesudah tamat, `nara.catatan.v1`) · `src/lib/audio.ts` musik dan SFX (`public/audio/`) · `galeri/<kategori>/` gambar untuk tab Aset (otomatis terbaca).

## Yang belum beres
- Video 3 file, Nara final, bagian "(lengkapi)" di Daftar Pustaka, cek tampilan di HP dan laptop asli.
- Cutout Kresna dan Puntadewa mentok di tepi kiri file sumber (mungkin terpotong).
