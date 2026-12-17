// CATATAN NARA: buku catatan yang terbuka sesudah pemain menamatkan cerita.
// Isinya hanya merangkum yang sudah dibahas di dialog (src/data/wayang.ts), tidak menambah fakta baru.
// Tanda sumber mengikuti docs/wayang-database-v2.md: "menurut label museum" = dari label koleksi.

export interface Catatan {
  /** satu kalimat ringkas di bawah nama */
  ringkas: string;
  fakta: string[];
  /** keterangan sumber di kaki halaman */
  sumber: string;
}

export const catatan: Record<string, Catatan> = {
  wisanggeni: {
    ringkas: 'Putra Arjuna yang lahir dari seorang bidadari.',
    fakta: [
      'Menurut label museum, Wisanggeni adalah putra Arjuna dan bidadari Batari Dresanala, putri Batara Brama dan Dewi Saraswati.',
      'Label museum menyebutnya tokoh istimewa dalam pewayangan Jawa. Ia tidak muncul di Mahabharata versi India.',
      'Sifatnya pemberani dan tegas dalam bersikap, dengan kesaktian yang dianggap luar biasa.',
      'Ukuran wayang suket di etalase, menurut label: tinggi ±66 cm, lebar ±18 cm.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Digital Wayang Encyclopedia.',
  },
  kurupati: {
    ringkas: 'Duryudana, sulung Kurawa dan raja Astina.',
    fakta: [
      'Kurupati dikenal juga sebagai Duryudana. Menurut label museum, ia tokoh antagonis utama dalam kisah Mahabharata.',
      'Putra sulung Destarastra dan Gendari, yang tertua dari seratus Kurawa. Ia bertakhta di Astina.',
      'Pandawa meminta kembali separuh Astina dan Indraprasta. Kurupati menolak, dan dari situ perselisihan besar dimulai.',
      'Istrinya Banowati, putri Prabu Salya.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Sudarsono (2012); Digital Wayang Encyclopedia.',
  },
  karna: {
    ringkas: 'Papan wayang suket, dan Karna sebagai pelengkap.',
    fakta: [
      'Etalase ini memuat papan penjelasan umum wayang suket, bukan label satu tokoh.',
      'Menurut papan museum, wayang suket adalah varian wayang kulit yang dibuat dari rumput (suket) dan bisa awet sampai ±20 tahun.',
      'Karna dipilih sebagai tokoh pelengkap di game ini, bukan dari label museum.',
      'Dalam Mahabharata, Karna berdiri di pihak Kurawa dan berhadapan dengan Arjuna, seperti dalam lakon "Karna Tandhing".',
      'Dalam perang Bharatayudha, Karna menggugurkan Gatotkaca, putra Bima.',
    ],
    sumber: 'Papan Wayang Suket, Museum Ranggawarsita; Wahyudi (2019); Fidelia & Pratama (2018).',
  },
  banowati: {
    ringkas: 'Putri Prabu Salya dan istri Duryudana.',
    fakta: [
      'Menurut label museum, Banowati adalah putri Prabu Salya.',
      // TODO verifikasi: nama negara di label kurang terbaca; "Mandaraka" dari dialog game
      'Dalam cerita, Prabu Salya adalah raja Mandaraka.',
      'Ia menikah dengan Duryudana dan tinggal di Astina.',
      'Anaknya dua: Lesmana Mandrakumara dan Lesmanawati.',
      'Dalam banyak lakon Jawa, hatinya dikisahkan tertuju pada Arjuna, sehingga kisahnya sering serba sulit.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Triameliani & Kawi (2022).',
  },
  kresna: {
    ringkas: 'Putra Raja Basudewa yang pandai berunding.',
    fakta: [
      'Menurut label museum, Kresna adalah putra Raja Basudewa.',
      'Ia dikenal piawai berbicara, diplomatis, dan sakti, sehingga disegani kawan maupun lawan.',
      'Kresna berpihak pada Pandawa. Ia pernah menjadi duta Pandawa ke Astina untuk meminta hak atas takhta, tetapi perundingan itu gagal.',
      'Dalam banyak lakon, ia dipercaya sebagai titisan Dewa Wisnu.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Sudarsono (2012).',
  },
  bima: {
    ringkas: 'Putra kedua Pandawa yang bicara apa adanya.',
    fakta: [
      'Bima adalah putra kedua Pandawa. Ia bicara apa adanya kepada siapa pun dan tidak biasa berbasa-basi.',
      'Senjatanya Gada Rujakpolo dan Kuku Pancanaka yang tajam.',
      'Anaknya yang terkenal Gatotkaca, bersaudara dengan Antareja dan Antasena.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Ardhi dkk. (2018); Digital Wayang Encyclopedia.',
  },
  arjuna: {
    ringkas: 'Putra ketiga Pandawa, pemilik panah Pasopati.',
    fakta: [
      'Menurut label museum, Arjuna adalah putra ketiga Pandawa dan putra Dewi Kunti.',
      'Kresna adalah teman dekatnya dan sering mendampinginya.',
      'Senjata andalannya panah Pasopati. Dalam cerita, panah itu pemberian Dewa Indra, ayahnya di kahyangan.',
      'Ia ayah Wisanggeni, dari bidadari Dresanala.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Wahyudi (2019); Digital Wayang Encyclopedia.',
  },
  puntadewa: {
    ringkas: 'Sulung Pandawa yang dijuluki Ajasatru.',
    fakta: [
      'Menurut label museum, Puntadewa adalah putra sulung Pandawa Lima. Ia juga dikenal sebagai Yudhistira.',
      'Wataknya sabar, ikhlas, dan percaya pada kekuasaan Tuhan. Ia tekun dalam agama, adil, jujur, dan tahu cara membalas budi.',
      'Julukannya "Ajasatru", artinya orang yang tidak mempunyai musuh.',
      'Pusakanya Jamus Kalimasada, pusaka kerajaan Amarta.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Wyth (2023); Mujiyat & Sondari (2002).',
  },
  sadewa: {
    ringkas: 'Pandawa paling muda, kembaran Nakula.',
    fakta: [
      'Menurut label museum, Sadewa adalah anggota Pandawa yang paling muda.',
      'Ia kembar dengan Nakula.',
      // TODO verifikasi: orang tua dan akhir kisah Sadewa belum dicek ke sumber tertulis
      'Dalam cerita Jawa, ayahnya Pandu dan ibunya Dewi Madrim.',
      'Bersama saudara-saudaranya, ia ikut dalam perjalanan terakhir Pandawa menuju Gunung Mahameru.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita.',
  },
  nakula: {
    ringkas: 'Putra keempat Pandawa yang pandai berkuda.',
    fakta: [
      'Menurut label museum, Nakula adalah putra keempat Pandawa. Ia kembaran Sadewa.',
      'Konon ia dianggap yang paling tampan di antara Pandawa, dan pandai berkuda.',
      // TODO verifikasi: nama "Pinten" dan akhir kisah Nakula belum dicek ke sumber tertulis
      'Dalam pewayangan Jawa, kadang ia disebut Pinten.',
      'Bersama keempat saudaranya, ia menempuh perjalanan terakhir dengan tenang.',
    ],
    sumber: 'Label koleksi Museum Ranggawarsita; Digital Wayang Encyclopedia.',
  },
};
