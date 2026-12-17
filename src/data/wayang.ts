import type { Wayang } from '../types/game';
import { nara, voiced, wayang } from './story';

// SEMUA ISI WAYANG ADA DI FILE INI, urut sesuai etalase di museum.
// Sumber fakta: label museum (foto pribadi) dan daftar pustaka (data/credits.ts).
// Gaya bicara dan pertanyaan renungan adalah adaptasi kreatif, bukan kutipan lakon.
// Tokoh ke-3 (Karna) adalah pelengkap; foto etalasenya memuat papan penjelasan umum wayang suket.
// `flip: true` = gambar dibalik horizontal supaya wayang menghadap ke Nara (kiri).

const list: Wayang[] = [
  {
    id: 'wisanggeni', name: 'Wisanggeni', image: '/wayang/wisanggeni.webp', box: '/wayang/wisanggeni-box.webp', flip: true,
    caption: 'Wayang Suket Wisanggeni',
    talk: [
      nara('Nah, ini tampilannya di pertunjukan wayang. Kamu siapa?', 'curious'),
      wayang('Aku Wisanggeni. Orang bilang tokoh sepertiku hanya ada di tradisi Jawa.'),
      nara('Eh, beneran? Nggak ada di Mahabharata versi India?', 'surprised'),
      wayang('Benar. Aku muncul dalam kisah pewayangan Jawa, sebagai putra Arjuna.'),
    ],
    questions: [
      { id: 'ibu', label: 'Ibumu siapa?', answer: [
        wayang('Ibuku bidadari, Batari Dresanala. Beliau putri Batara Brama dan Dewi Saraswati.'),
        nara('Keluarga langit semua, ya!', 'surprised'),
      ] },
      { id: 'sifat', label: 'Kamu orangnya seperti apa?', answer: [
        wayang('Kata orang, aku pemberani dan tegas dalam bersikap.'),
        wayang('Soal kesaktian, aku dianggap luar biasa. Tapi jangan bilang-bilang, ya.'),
      ] },
    ],
    quiz: {
      prompt: 'Wisanggeni adalah putra tokoh Pandawa yang mana?',
      choices: ['Arjuna', 'Bima', 'Nakula'], correctIndex: 0,
      explanation: 'Wisanggeni putra Arjuna, dari bidadari Batari Dresanala.',
      hint: 'Nama ayahnya disebut di awal obrolan tadi.',
    },
  },
  {
    id: 'kurupati', name: 'Kurupati', image: '/wayang/kurupati.webp', box: '/wayang/kurupati-box.webp', flip: true,
    caption: 'Wayang Suket Kurupati',
    talk: [
      nara('Auranya beda ya. Dia tokoh antagonis, kan?', 'curious'),
      wayang('Namaku Kurupati. Kamu mungkin lebih mengenalku sebagai Duryudana.'),
      nara('Yang jadi tokoh antagonis utama di Mahabharata itu?', 'surprised'),
      wayang('Begitulah ceritanya. Aku putra sulung Destarastra dan Gendari.'),
    ],
    questions: [
      { id: 'pasukan', label: 'Kamu memimpin siapa saja?', answer: [
        wayang('Para Kurawa, seratus bersaudara. Akulah yang tertua, dan aku bertakhta di Astina.'),
      ] },
      { id: 'konflik', label: 'Kenapa kamu bersaing dengan Pandawa?', answer: [
        wayang('Pandawa meminta kembali separuh Astina dan Indraprasta. Aku menolak.'),
        nara('Jadi soal takhta, ya.', 'thinking'),
        wayang('Dari situ perselisihan besar dimulai.'),
      ] },
    ],
    quiz: {
      prompt: 'Siapa istri Kurupati atau Duryudana?',
      choices: ['Banowati', 'Srikandi', 'Dewi Kunti'], correctIndex: 0,
      explanation: 'Banowati, putri Prabu Salya. Wayang sukunya ada di etalase berikutnya.',
      hint: 'Namanya diawali "Ba".',
    },
  },
  {
    id: 'karna', name: 'Karna', image: '/wayang/karna.webp', box: '/wayang/karna-box.webp', flip: true,
    caption: 'Wayang Suket',
    talk: [
      nara('Papan di etalase ini menjelaskan wayang suket secara umum, bukan satu tokoh.'),
      nara('Isinya: wayang suket itu varian wayang kulit, dibuat dari rumput, bisa awet sampai ±20 tahun.', 'thinking'),
      nara('Nah, di versi wayang kulit, yang berdiri di sini adalah…', 'curious'),
      wayang('Karna. Dalam Mahabharata, aku berdiri di pihak Kurawa dan berhadapan dengan Arjuna.'),
    ],
    questions: [
      { id: 'tanding', label: 'Kamu pernah bertarung dengan siapa?', answer: [
        wayang('Dengan Arjuna. Lakon "Karna Tandhing" menceritakan pertarungan kami.'),
      ] },
      { id: 'gatotkaca', label: 'Apa kaitanmu dengan Gatotkaca?', answer: [
        wayang('Dalam perang Bharatayudha, akulah yang menggugurkan Gatotkaca, putra Bima.'),
        nara('Wah, berat juga ceritanya.', 'surprised'),
      ] },
    ],
    quiz: {
      prompt: 'Wayang suket dibuat dari bahan apa?',
      choices: ['Rumput (suket)', 'Kulit kerbau', 'Kayu jati'], correctIndex: 0,
      explanation: 'Suket artinya rumput dalam bahasa Jawa, dianyam jadi tokoh wayang.',
      hint: 'Ingat obrolan kita waktu jalan tadi.',
    },
  },
  {
    id: 'banowati', name: 'Banowati', image: '/wayang/banowati.webp', box: '/wayang/banowati-box.webp', flip: true,
    caption: 'Wayang Suket Banowati',
    talk: [
      nara('Yang ini kelihatan anggun banget. Siapa namamu?', 'curious'),
      wayang('Aku Banowati, putri Prabu Salya dari Mandaraka.'),
      nara('Terus, sekarang kamu tinggal di mana?', 'curious'),
      wayang('Aku menikah dengan Duryudana, jadi aku tinggal di Astina.'),
    ],
    questions: [
      { id: 'anak', label: 'Kamu punya anak?', answer: [
        wayang('Dua. Lesmana Mandrakumara dan Lesmanawati.'),
      ] },
      { id: 'hati', label: 'Benarkah hatimu terbagi?', answer: [
        wayang('Dalam banyak lakon Jawa, hatiku memang tertuju pada Arjuna.'),
        nara('Wah, rumit ya ceritanya.', 'thinking'),
        wayang('Itulah kenapa aku sering dikisahkan serba sulit.'),
      ] },
    ],
    quiz: {
      prompt: 'Banowati adalah putri raja siapa?',
      choices: ['Prabu Salya', 'Prabu Basudewa', 'Prabu Drupada'], correctIndex: 0,
      explanation: 'Banowati putri Prabu Salya, raja Mandaraka.',
      hint: 'Ia disebut di perkenalan tadi.',
    },
  },
  {
    id: 'kresna', name: 'Kresna', image: '/wayang/kresna.webp', box: '/wayang/kresna-box.webp',
    caption: 'Wayang Suket Kresna',
    talk: [
      nara('Katanya yang ini pandai bicara, nih.', 'curious'),
      wayang('Aku Kresna, putra Raja Basudewa.'),
      nara('Kenapa kamu disegani kawan maupun lawan?', 'curious'),
      wayang('Karena aku lebih suka mencari jalan lewat perundingan. Tapi aku tetap sakti kalau perlu.'),
    ],
    questions: [
      { id: 'peran', label: 'Apa peranmu di konflik Pandawa?', answer: [
        wayang('Aku berpihak pada Pandawa. Aku pernah jadi duta mereka ke Astina untuk meminta hak atas takhta.'),
        wayang('Sayangnya, perundingan itu gagal.'),
      ] },
      { id: 'dewa', label: 'Benarkah kamu titisan dewa?', answer: [
        wayang('Dalam banyak lakon, aku dipercaya sebagai titisan Dewa Wisnu.'),
        nara('Pantas dihormati.', 'surprised'),
      ] },
    ],
    quiz: {
      prompt: 'Kresna dikenal unggul dalam hal apa?',
      choices: ['Berunding atau diplomasi', 'Menganyam rumput', 'Berkuda'], correctIndex: 0,
      explanation: 'Kresna terkenal diplomatis dan pandai bicara, makanya disegani.',
      hint: 'Ia lebih suka bicara daripada bertarung.',
    },
  },
  {
    id: 'bima', name: 'Bima', image: '/wayang/bima.webp', box: '/wayang/bima-box.webp',
    caption: 'Wayang Suket Bima',
    talk: [
      nara('Wah, besar dan gagah. Siapa namamu?', 'surprised'),
      wayang('Aku Bima, putra kedua Pandawa. Aku bicara apa adanya.'),
      nara('Ke siapa pun?', 'curious'),
      wayang('Ke siapa pun. Aku tidak biasa berbasa-basi.'),
    ],
    questions: [
      { id: 'senjata', label: 'Apa senjatamu?', answer: [
        wayang('Gada Rujakpolo, dan Kuku Pancanaka yang tajam.'),
      ] },
      { id: 'anak', label: 'Siapa anakmu yang terkenal?', answer: [
        wayang('Gatotkaca. Dia punya saudara bernama Antareja dan Antasena.'),
        nara('Aku baru dengar dua nama itu.', 'thinking'),
      ] },
    ],
    quiz: {
      prompt: 'Senjata berbentuk kuku milik Bima bernama…',
      choices: ['Kuku Pancanaka', 'Panah Pasopati', 'Jamus Kalimasada'], correctIndex: 0,
      explanation: 'Pancanaka milik Bima. Pasopati milik Arjuna, Kalimasada milik Puntadewa.',
      hint: 'Namanya diawali "Panca".',
    },
  },
  {
    id: 'arjuna', name: 'Arjuna', image: '/wayang/arjuna.webp', box: '/wayang/arjuna-box.webp',
    caption: 'Wayang Suket Arjuna',
    talk: [
      nara('Yang ini ketiga dari Pandawa, ya?', 'curious'),
      wayang('Benar. Aku Arjuna, putra ketiga Pandawa dan putra Dewi Kunti.'),
      nara('Kamu sahabat Kresna, kan?', 'happy'),
      wayang('Kresna teman dekatku. Beliau sering mendampingiku di banyak peristiwa.'),
    ],
    questions: [
      { id: 'panah', label: 'Apa senjata andalanmu?', answer: [
        wayang('Panah Pasopati. Dalam cerita, itu pemberian dari Dewa Indra, ayahku di kahyangan.'),
      ] },
      { id: 'anak', label: 'Siapa anakmu yang ada di sini?', answer: [
        wayang('Wisanggeni, putraku dengan bidadari Dresanala. Kalian sudah bertemu dia tadi.'),
        nara('Yang pemberani itu, ya!', 'happy'),
      ] },
    ],
    quiz: {
      prompt: 'Arjuna adalah putra ke berapa dalam Pandawa?',
      choices: ['Ketiga', 'Kedua', 'Keempat'], correctIndex: 0,
      explanation: 'Arjuna putra ketiga Pandawa, putra Dewi Kunti.',
      hint: 'Ia menyebutnya sendiri di awal obrolan.',
    },
  },
  {
    id: 'puntadewa', name: 'Puntadewa', image: '/wayang/puntadewa.webp', box: '/wayang/puntadewa-box.webp', flip: true,
    caption: 'Wayang Suket Puntadewa',
    talk: [
      nara('Yang ini tenang banget auranya.', 'curious'),
      wayang('Aku Puntadewa, putra sulung Pandawa Lima. Aku juga dikenal sebagai Yudhistira.'),
      nara('Julukanmu "Ajasatru", kan?', 'happy'),
      wayang('Benar. Artinya orang yang tidak mempunyai musuh.'),
    ],
    questions: [
      { id: 'sifat', label: 'Kamu orangnya seperti apa?', answer: [
        wayang('Aku berusaha sabar, ikhlas, dan percaya pada kekuasaan Tuhan.'),
        wayang('Aku tekun dalam agama, adil, jujur, dan tahu cara membalas budi.'),
      ] },
      { id: 'pusaka', label: 'Kamu punya pusaka?', answer: [
        wayang('Jamus Kalimasada, pusaka kerajaan Amarta.'),
        nara('Nama yang indah.', 'happy'),
      ] },
    ],
    quiz: {
      prompt: 'Apa arti julukan "Ajasatru"?',
      choices: ['Orang yang tidak punya musuh', 'Orang paling kuat', 'Raja segala raja'], correctIndex: 0,
      explanation: 'Ajasatru artinya orang yang tidak mempunyai musuh.',
      hint: 'Sifatnya sabar dan jujur.',
    },
  },
  {
    id: 'sadewa', name: 'Sadewa', image: '/wayang/sadewa.webp', box: '/wayang/sadewa-box.webp',
    caption: 'Wayang Suket Sadewa',
    talk: [
      nara('Yang ini yang paling kecil di antara Pandawa?', 'curious'),
      wayang('Aku Sadewa, Pandawa yang paling muda.'),
      nara('Kamu kembar, kan?', 'happy'),
      wayang('Dengan Nakula. Kami selalu berdua.'),
    ],
    questions: [
      { id: 'ortu', label: 'Siapa orang tuamu?', answer: [
        wayang('Dalam cerita Jawa, ayahku Pandu dan ibuku Dewi Madrim.'),
      ] },
      { id: 'akhir', label: 'Bagaimana akhir kisahmu?', answer: [
        wayang('Bersama saudara-saudaraku, aku ikut dalam perjalanan terakhir Pandawa menuju Gunung Mahameru.'),
        nara('Hening banget ceritanya.', 'thinking'),
      ] },
    ],
    quiz: {
      prompt: 'Sadewa adalah anggota Pandawa yang…',
      choices: ['Paling muda', 'Paling tua', 'Ketiga'], correctIndex: 0,
      explanation: 'Sadewa Pandawa yang paling muda, dan kembar dengan Nakula.',
      hint: 'Ia menyebutnya sendiri tadi.',
    },
  },
  {
    id: 'nakula', name: 'Nakula', image: '/wayang/nakula.webp', box: '/wayang/nakula-box.webp',
    caption: 'Wayang Suket Nakula',
    talk: [
      nara('Yang terakhir! Kembarannya Sadewa, ya?', 'happy'),
      wayang('Aku Nakula, putra keempat Pandawa.'),
      nara('Katanya kamu ganteng banget.', 'curious'),
      wayang('Konon aku dianggap yang paling tampan di antara Pandawa. Aku juga pandai berkuda.'),
    ],
    questions: [
      { id: 'nama', label: 'Ada nama lain untukmu?', answer: [
        wayang('Dalam pewayangan Jawa, kadang aku disebut Pinten.'),
      ] },
      { id: 'akhir', label: 'Bagaimana kisahmu berakhir?', answer: [
        wayang('Bersama keempat saudaraku, aku menempuh perjalanan terakhir dengan tenang.'),
        nara('Terima kasih sudah bercerita.', 'happy'),
      ] },
    ],
    quiz: {
      prompt: 'Nakula dikenal pandai…',
      choices: ['Berkuda', 'Memanah', 'Memasak'], correctIndex: 0,
      explanation: 'Nakula dikenal sebagai penunggang kuda yang ahli.',
      hint: 'Ia disebut menyukai hewan bertubuh tegap.',
    },
  },
];

/** Nama file voice over: /voice/<id>-obrolan-01.mp3 untuk obrolan awal, /voice/<id>-<id pertanyaan>-01.mp3 untuk jawaban. */
export const wayangList: Wayang[] = list.map((w) => ({
  ...w,
  talk: voiced(`${w.id}-obrolan`, w.talk),
  questions: w.questions.map((q) => ({ ...q, answer: voiced(`${w.id}-${q.id}`, q.answer) })),
}));

/** Bagian latar ruang: 0 = etalase 1-3, 1 = 4-6, 2 = 7-10 */
export const roomSection = (index: number) => (index < 3 ? 0 : index < 6 ? 1 : 2);

/** Tinggi nada bunyi "blip" saat wayang bicara (1 = asli). Rendah = berat/berwibawa, tinggi = muda/halus. */
export const blipPitch: Record<string, number> = {
  wisanggeni: 1.15, kurupati: 0.78, karna: 0.88, banowati: 1.3, kresna: 0.95,
  bima: 0.7, arjuna: 1.05, puntadewa: 0.9, sadewa: 1.2, nakula: 1.12,
};
