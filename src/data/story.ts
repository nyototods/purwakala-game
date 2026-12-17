import type { Expression, Line, Quiz } from '../types/game';

export const nara = (text: string, expression: Expression = 'happy', voice?: string): Line => ({ speaker: 'nara', text, expression, voice });
export const wayang = (text: string, voice?: string): Line => ({ speaker: 'wayang', text, voice });

/** Pasang nama file voice over otomatis: /voice/<nama>-01.mp3, -02.mp3, dst. sesuai urutan baris.
 *  Baris yang sudah punya `voice` sendiri tidak diubah. Naskah lengkap: docs/naskah-voice-over.md (npm run naskah).
 *  Kalau menyisipkan atau menghapus baris, nomor sesudahnya ikut bergeser: jalankan lagi npm run naskah. */
export const voiced = (name: string, lines: Line[]): Line[] =>
  // wayang tidak memakai voice over: suaranya bunyi "blip" saat teks muncul (lihat src/lib/audio.ts)
  lines.map((l, i) => (l.speaker === 'wayang' ? l : { ...l, voice: l.voice ?? `/voice/${name}-${String(i + 1).padStart(2, '0')}.mp3` }));

// 1. Kenalan di pintu masuk (foto diam; maju dengan ketukan)
export const introLines: Line[] = voiced('intro', [
  nara('Hai! Aku Nara. Penjelajah waktu… tapi tanpa mesin waktu, hehe.'),
  nara('Kita lagi di depan Gedung D, Museum Ranggawarsita, Semarang.', 'curious'),
  nara('Hari ini aku mau kenalan sama penghuni ruang wayang.', 'thinking'),
  nara('Katanya koleksinya wayang suket, wayang dari rumput!', 'surprised'),
  nara('Aku penasaran banget sama ceritanya.', 'curious'),
  nara('Temani aku, ya! Kita jalan ke sana bareng.'),
]);

// 2. Jalan sambil ngobrol santai (video berjalan, teks maju sendiri sesuai durasi video).
export const walks: { videoId: string; lines: Line[] }[] = [
  {
    videoId: 'jalan-1',
    lines: voiced('jalan1', [
      nara('Pelan-pelan aja, banyak yang bisa dilirik.'),
      nara('Museum itu kayak mesin waktu versi tenang. Semua benda diam, tapi menyimpan cerita.', 'thinking'),
      nara('Kamu pernah nonton pertunjukan wayang, nggak?', 'curious'),
      nara('Aku sih baru nonton sebentar, tapi suka banget lihat bayangannya.'),
      nara('Dulu wayang jadi cara orang mendengar cerita dan nilai-nilai hidup.', 'thinking'),
      nara('Nah, yang kita cari itu wayang suket. Bahannya rumput, lho!', 'surprised'),
      nara('Kata papan di museum, bisa awet sampai sekitar dua puluh tahun.'),
      nara('Rumput yang dianyam bisa jadi tokoh cerita. Keren, kan?', 'happy'),
    ]),
  },
  {
    videoId: 'jalan-2',
    lines: voiced('jalan2', [
      nara('Kompasku mulai gerak-gerak nih…', 'surprised'),
      nara('Ruangannya makin tenang. Kayaknya kita hampir sampai.', 'curious'),
      nara('Jangan lupa perhatikan etalasenya satu per satu ya.'),
      nara('Kayaknya ruang wayangnya sudah dekat!', 'happy'),
    ]),
  },
];

// 3. Masuk ruang wayang (video 04), main quest dimulai
export const arriveLines: Line[] = voiced('tiba', [
  nara('Wah… lihat deh. Mereka berjajar rapi banget.', 'surprised'),
  nara('Misi utama: kenalan sama sepuluh wayang, satu per satu. Siap?', 'happy'),
]);

export const askPrompt = 'Mau tanya apa?';

/** Tanggapan Nara sesudah menjawab kuis. Hanya diucapkan (voice: /voice/kuis-<id>-<jenis>.mp3), tidak tampil sebagai teks. */
export type QuizFeedback = 'benar' | 'salah' | 'gagal';
export const quizFeedback = (quiz: Quiz, kind: QuizFeedback): string =>
  kind === 'benar' ? `Tepat! ${quiz.explanation}`
  : kind === 'gagal' ? `Nggak apa-apa. ${quiz.explanation}`
  : `Hampir! ${quiz.hint} Coba sekali lagi.`;

export const endingLines: Line[] = voiced('penutup', [
  nara('Sepuluh-sepuluhnya sudah kenalan. Catatanku penuh!'),
  nara('Mereka bisa terus bercerita kalau ada yang mau mendengar.', 'thinking'),
  nara('Kapan-kapan temui mereka langsung di museum, ya!'),
]);
