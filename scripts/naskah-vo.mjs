// Membuat naskah voice over dari data game: docs/naskah-voice-over.md dan .csv
// Jalankan: npm run naskah   (ulangi setiap kali dialog diubah, supaya nama file tetap cocok)
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const story = await server.ssrLoadModule('/src/data/story.ts');
  const { wayangList } = await server.ssrLoadModule('/src/data/wayang.ts');

  const tone = {
    happy: 'ceria', curious: 'penasaran', surprised: 'kaget, takjub', thinking: 'merenung, pelan', confused: 'bingung',
  };
  const file = (voice) => voice.replace(/^\/voice\//, '');
  /** satu bagian naskah: judul, keterangan, baris-baris */
  const sections = [];
  const add = (title, note, rows) => { if (rows.length) sections.push({ title, note, rows }); };
  // hanya baris yang punya file voice (Nara); wayang memakai bunyi blip, tanpa voice over
  const fromLines = (lines) => lines.filter((l) => l.voice).map((l) => ({
    file: file(l.voice),
    speaker: 'Nara',
    tone: tone[l.expression ?? 'happy'],
    text: l.text,
  }));

  add('Pembuka: depan Gedung D', 'Foto pintu masuk. Teks maju dengan ketukan.', fromLines(story.introLines));
  add('Jalan 1 (video 02-jalan.mp4, ±38 detik)', 'Teks maju sendiri. Total semua baris sebaiknya ≤ 35 detik supaya selesai sebelum video habis.', fromLines(story.walks[0].lines));
  add('Jalan 2 (video 03-jalan.mp4, ±16 detik)', 'Teks maju sendiri. Total semua baris sebaiknya ≤ 15 detik.', fromLines(story.walks[1].lines));
  add('Tiba di ruang wayang', 'Foto ruang (room.webp). Teks maju dengan ketukan.', fromLines(story.arriveLines));

  for (const w of wayangList) {
    add(`${w.name}: obrolan awal`, `${w.caption}. Baris wayang tidak di-voice (bunyi blip).`, fromLines(w.talk));
    for (const q of w.questions) add(`${w.name}: "${q.label}"`, 'Jawaban saat pemain memilih pertanyaan ini.', fromLines(q.answer));
  }
  add('Tanggapan kuis (dipakai semua wayang)', 'Hanya suara, tanpa kotak teks. Kalimatnya umum, tidak menyebut jawaban.', [
    { file: 'kuis-benar.mp3', speaker: 'Nara', tone: 'senang, bangga', text: '(bebas, mis. "Tepat!")' },
    { file: 'kuis-salah.mp3', speaker: 'Nara', tone: 'menyemangati', text: '(bebas, mis. "Hampir! Coba sekali lagi.")' },
    { file: 'kuis-gagal.mp3', speaker: 'Nara', tone: 'lembut, menghibur', text: '(bebas, mis. "Nggak apa-apa, ini jawabannya.")' },
  ]);
  add('Penutup', 'Layar akhir. Teks maju dengan ketukan.', fromLines(story.endingLines));

  const all = sections.flatMap((s) => s.rows);
  const cell = (t) => t.replace(/\|/g, '\\|');

  const md = [
    '# Naskah Voice Over: Purwakala, Echoes of Time',
    '',
    '_Dibuat otomatis oleh `npm run naskah` dari `src/data/`. Jangan disunting langsung: ubah dialognya di data, lalu jalankan ulang._',
    '',
    '## Cara pakai',
    '',
    '- Simpan setiap rekaman sebagai **mp3** di `public/voice/` dengan nama **persis** seperti kolom File.',
    '- File yang belum ada dilewati: game tetap jalan dengan tempo baca biasa. Jadi rekaman bisa dicicil.',
    '- Kalau voice sudah ada, teks maju 0,6 detik setelah suaranya selesai (saat Auto menyala dan saat berjalan).',
    '- Sisakan jeda hening sekitar 0,2 detik di awal dan akhir file. Volume antar file sebaiknya disamakan (normalisasi).',
    '- Kolom Nada diambil dari ekspresi wajah Nara di layar. Wayang tidak memakai voice over (bunyi blip, lihat src/lib/audio.ts).',
    '- Kalau dialog disisipi atau dihapus, nomor file sesudahnya ikut bergeser. Jalankan `npm run naskah` lagi dan cocokkan nama filenya.',
    '- Versi CSV (untuk ditempel ke layanan TTS secara massal): `docs/naskah-voice-over.csv`.',
    '',
    `Total **${all.length} file**, semuanya suara Nara.`,
    '',
    ...sections.flatMap((s) => [
      `## ${s.title}`,
      '',
      `_${s.note}_`,
      '',
      '| File | Pembicara | Nada | Teks |',
      '|---|---|---|---|',
      ...s.rows.map((r) => `| \`${r.file}\` | ${r.speaker} | ${r.tone} | ${cell(r.text)} |`),
      '',
    ]),
  ].join('\n');

  const csvCell = (t) => `"${String(t).replace(/"/g, '""')}"`;
  const csv = ['file,pembicara,nada,teks', ...all.map((r) => [r.file, r.speaker, r.tone, r.text].map(csvCell).join(','))].join('\n') + '\n';

  writeFileSync('docs/naskah-voice-over.md', md);
  writeFileSync('docs/naskah-voice-over.csv', '\ufeff' + csv); // BOM: supaya Excel membaca huruf dengan benar
  console.log(`Naskah dibuat: ${all.length} file voice Nara.`);
} finally {
  await server.close();
}
