# Naskah Voice Over: Purwakala, Echoes of Time

_Dibuat otomatis oleh `npm run naskah` dari `src/data/`. Jangan disunting langsung: ubah dialognya di data, lalu jalankan ulang._

## Cara pakai

- Simpan setiap rekaman sebagai **mp3** di `public/voice/` dengan nama **persis** seperti kolom File.
- File yang belum ada dilewati: game tetap jalan dengan tempo baca biasa. Jadi rekaman bisa dicicil.
- Kalau voice sudah ada, teks maju 0,6 detik setelah suaranya selesai (saat Auto menyala dan saat berjalan).
- Sisakan jeda hening sekitar 0,2 detik di awal dan akhir file. Volume antar file sebaiknya disamakan (normalisasi).
- Kolom Nada diambil dari ekspresi wajah Nara di layar. Wayang tidak memakai voice over (bunyi blip, lihat src/lib/audio.ts).
- Kalau dialog disisipi atau dihapus, nomor file sesudahnya ikut bergeser. Jalankan `npm run naskah` lagi dan cocokkan nama filenya.
- Versi CSV (untuk ditempel ke layanan TTS secara massal): `docs/naskah-voice-over.csv`.

Total **57 file**, semuanya suara Nara.

## Pembuka: depan Gedung D

_Foto pintu masuk. Teks maju dengan ketukan._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `intro-01.mp3` | Nara | ceria | Hai! Aku Nara. Penjelajah waktu… tapi tanpa mesin waktu, hehe. |
| `intro-02.mp3` | Nara | penasaran | Kita lagi di depan Gedung D, Museum Ranggawarsita, Semarang. |
| `intro-03.mp3` | Nara | merenung, pelan | Hari ini aku mau kenalan sama penghuni ruang wayang. |
| `intro-04.mp3` | Nara | kaget, takjub | Katanya koleksinya wayang suket, wayang dari rumput! |
| `intro-05.mp3` | Nara | penasaran | Aku penasaran banget sama ceritanya. |
| `intro-06.mp3` | Nara | ceria | Temani aku, ya! Kita jalan ke sana bareng. |

## Jalan 1 (video 02-jalan.mp4, ±38 detik)

_Teks maju sendiri. Total semua baris sebaiknya ≤ 35 detik supaya selesai sebelum video habis._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `jalan1-01.mp3` | Nara | ceria | Pelan-pelan aja, banyak yang bisa dilirik. |
| `jalan1-02.mp3` | Nara | merenung, pelan | Museum itu kayak mesin waktu versi tenang. Semua benda diam, tapi menyimpan cerita. |
| `jalan1-03.mp3` | Nara | penasaran | Kamu pernah nonton pertunjukan wayang, nggak? |
| `jalan1-04.mp3` | Nara | ceria | Aku sih baru nonton sebentar, tapi suka banget lihat bayangannya. |
| `jalan1-05.mp3` | Nara | merenung, pelan | Dulu wayang jadi cara orang mendengar cerita dan nilai-nilai hidup. |
| `jalan1-06.mp3` | Nara | kaget, takjub | Nah, yang kita cari itu wayang suket. Bahannya rumput, lho! |
| `jalan1-07.mp3` | Nara | ceria | Kata papan di museum, bisa awet sampai sekitar dua puluh tahun. |
| `jalan1-08.mp3` | Nara | ceria | Rumput yang dianyam bisa jadi tokoh cerita. Keren, kan? |

## Jalan 2 (video 03-jalan.mp4, ±16 detik)

_Teks maju sendiri. Total semua baris sebaiknya ≤ 15 detik._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `jalan2-01.mp3` | Nara | kaget, takjub | Kompasku mulai gerak-gerak nih… |
| `jalan2-02.mp3` | Nara | penasaran | Ruangannya makin tenang. Kayaknya kita hampir sampai. |
| `jalan2-03.mp3` | Nara | ceria | Jangan lupa perhatikan etalasenya satu per satu ya. |
| `jalan2-04.mp3` | Nara | ceria | Kayaknya ruang wayangnya sudah dekat! |

## Tiba di ruang wayang

_Foto ruang (room.webp). Teks maju dengan ketukan._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `tiba-01.mp3` | Nara | kaget, takjub | Wah… lihat deh. Mereka berjajar rapi banget. |
| `tiba-02.mp3` | Nara | ceria | Misi utama: kenalan sama sepuluh wayang, satu per satu. Siap? |

## Wisanggeni: obrolan awal

_Wayang Suket Wisanggeni. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `wisanggeni-obrolan-01.mp3` | Nara | penasaran | Nah, ini tampilannya di pertunjukan wayang. Kamu siapa? |
| `wisanggeni-obrolan-03.mp3` | Nara | kaget, takjub | Eh, beneran? Nggak ada di Mahabharata versi India? |

## Wisanggeni: "Ibumu siapa?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `wisanggeni-ibu-02.mp3` | Nara | kaget, takjub | Keluarga langit semua, ya! |

## Kurupati: obrolan awal

_Wayang Suket Kurupati. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `kurupati-obrolan-01.mp3` | Nara | penasaran | Auranya beda ya. Dia tokoh antagonis, kan? |
| `kurupati-obrolan-03.mp3` | Nara | kaget, takjub | Yang jadi tokoh antagonis utama di Mahabharata itu? |

## Kurupati: "Kenapa kamu bersaing dengan Pandawa?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `kurupati-konflik-02.mp3` | Nara | merenung, pelan | Jadi soal takhta, ya. |

## Karna: obrolan awal

_Wayang Suket. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `karna-obrolan-01.mp3` | Nara | ceria | Papan di etalase ini menjelaskan wayang suket secara umum, bukan satu tokoh. |
| `karna-obrolan-02.mp3` | Nara | merenung, pelan | Isinya: wayang suket itu varian wayang kulit, dibuat dari rumput, bisa awet sampai ±20 tahun. |
| `karna-obrolan-03.mp3` | Nara | penasaran | Nah, di versi wayang kulit, yang berdiri di sini adalah… |

## Karna: "Apa kaitanmu dengan Gatotkaca?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `karna-gatotkaca-02.mp3` | Nara | kaget, takjub | Wah, berat juga ceritanya. |

## Banowati: obrolan awal

_Wayang Suket Banowati. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `banowati-obrolan-01.mp3` | Nara | penasaran | Yang ini kelihatan anggun banget. Siapa namamu? |
| `banowati-obrolan-03.mp3` | Nara | penasaran | Terus, sekarang kamu tinggal di mana? |

## Banowati: "Benarkah hatimu terbagi?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `banowati-hati-02.mp3` | Nara | merenung, pelan | Wah, rumit ya ceritanya. |

## Kresna: obrolan awal

_Wayang Suket Kresna. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `kresna-obrolan-01.mp3` | Nara | penasaran | Katanya yang ini pandai bicara, nih. |
| `kresna-obrolan-03.mp3` | Nara | penasaran | Kenapa kamu disegani kawan maupun lawan? |

## Kresna: "Benarkah kamu titisan dewa?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `kresna-dewa-02.mp3` | Nara | kaget, takjub | Pantas dihormati. |

## Bima: obrolan awal

_Wayang Suket Bima. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `bima-obrolan-01.mp3` | Nara | kaget, takjub | Wah, besar dan gagah. Siapa namamu? |
| `bima-obrolan-03.mp3` | Nara | penasaran | Ke siapa pun? |

## Bima: "Siapa anakmu yang terkenal?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `bima-anak-02.mp3` | Nara | merenung, pelan | Aku baru dengar dua nama itu. |

## Arjuna: obrolan awal

_Wayang Suket Arjuna. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `arjuna-obrolan-01.mp3` | Nara | penasaran | Yang ini ketiga dari Pandawa, ya? |
| `arjuna-obrolan-03.mp3` | Nara | ceria | Kamu sahabat Kresna, kan? |

## Arjuna: "Siapa anakmu yang ada di sini?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `arjuna-anak-02.mp3` | Nara | ceria | Yang pemberani itu, ya! |

## Puntadewa: obrolan awal

_Wayang Suket Puntadewa. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `puntadewa-obrolan-01.mp3` | Nara | penasaran | Yang ini tenang banget auranya. |
| `puntadewa-obrolan-03.mp3` | Nara | ceria | Julukanmu "Ajasatru", kan? |

## Puntadewa: "Kamu punya pusaka?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `puntadewa-pusaka-02.mp3` | Nara | ceria | Nama yang indah. |

## Sadewa: obrolan awal

_Wayang Suket Sadewa. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `sadewa-obrolan-01.mp3` | Nara | penasaran | Yang ini yang paling kecil di antara Pandawa? |
| `sadewa-obrolan-03.mp3` | Nara | ceria | Kamu kembar, kan? |

## Sadewa: "Bagaimana akhir kisahmu?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `sadewa-akhir-02.mp3` | Nara | merenung, pelan | Hening banget ceritanya. |

## Nakula: obrolan awal

_Wayang Suket Nakula. Baris wayang tidak di-voice (bunyi blip)._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `nakula-obrolan-01.mp3` | Nara | ceria | Yang terakhir! Kembarannya Sadewa, ya? |
| `nakula-obrolan-03.mp3` | Nara | penasaran | Katanya kamu ganteng banget. |

## Nakula: "Bagaimana kisahmu berakhir?"

_Jawaban saat pemain memilih pertanyaan ini._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `nakula-akhir-02.mp3` | Nara | ceria | Terima kasih sudah bercerita. |

## Tanggapan kuis (dipakai semua wayang)

_Hanya suara, tanpa kotak teks. Kalimatnya umum, tidak menyebut jawaban._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `kuis-benar.mp3` | Nara | senang, bangga | (bebas, mis. "Tepat!") |
| `kuis-salah.mp3` | Nara | menyemangati | (bebas, mis. "Hampir! Coba sekali lagi.") |
| `kuis-gagal.mp3` | Nara | lembut, menghibur | (bebas, mis. "Nggak apa-apa, ini jawabannya.") |

## Penutup

_Layar akhir. Teks maju dengan ketukan._

| File | Pembicara | Nada | Teks |
|---|---|---|---|
| `penutup-01.mp3` | Nara | ceria | Sepuluh-sepuluhnya sudah kenalan. Catatanku penuh! |
| `penutup-02.mp3` | Nara | merenung, pelan | Mereka bisa terus bercerita kalau ada yang mau mendengar. |
| `penutup-03.mp3` | Nara | ceria | Kapan-kapan temui mereka langsung di museum, ya! |
