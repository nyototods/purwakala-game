import type { Source } from '../types/game';

// DAFTAR PUSTAKA. Edit di sini. "(lengkapi)" = data belum tertera di sumber yang dibaca.
// Sebelum dikumpulkan: buka tiap tautan sekali dan cocokkan tahun, volume, halaman.

export const museumSource = 'Museum Ranggawarsita, Semarang. Label koleksi Wayang Suket (dokumentasi pribadi, tanggal kunjungan: lengkapi).';

export const disclaimer = 'Dialog tokoh adalah adaptasi kreatif untuk edukasi, bukan kutipan asli lakon.';

export const sources: Source[] = [
  { id: 'museum', citation: museumSource, note: 'Sumber utama nama, hubungan keluarga, dan sifat tokoh.' },
  { id: 'dwe', citation: 'Escobar Varela, M., dkk. (t.t.). Digital Wayang Encyclopedia. CC BY 4.0.', note: 'Wisanggeni, Duryudana (Kurupati), Banowati, Nakula, Bima, Arjuna.', url: 'https://villaorlado.github.io/wayangnetworks/' },
  { id: 'pradana', citation: 'Pradana, D. P. (2016). Wayang suket Purbalingga karya Badriyanto. Jurnal Pendidikan Seni Rupa, Universitas Negeri Yogyakarta (volume dan halaman: lengkapi).', note: 'Wayang suket dianyam dari rumput.', url: 'https://journal.student.uny.ac.id/serupa/article/download/1831/2616' },
  { id: 'sudarsono', citation: 'Sudarsono. (2012). Garap lakon Kresna Dhuta dalam pertunjukan wayang kulit purwa gaya Surakarta: Kajian tekstual simbolis. Harmonia, 12(1).', note: 'Kresna sebagai duta Pandawa; Duryudana menolak mengembalikan Astina.', url: 'https://journal.unnes.ac.id/nju/harmonia/article/download/2220/2282' },
  { id: 'triameliani', citation: 'Triameliani, R., & Kawi. (2022). "Banuasmara": Konsep garap penciptaan tari tradisi inovasi. Makalangan, 9(1).', note: 'Banowati, keluarga, dan anak-anaknya.', url: 'https://ojs.isbi.ac.id/index.php/makalangan/article/view/2068/1310' },
  { id: 'wahyudi', citation: 'Wahyudi, A. (2019). Lakon Karna Tandhing: Konsep pergantian musim dalam pemujaan Syiwa. Wayang Nusantara, 3(2), 80-90.', note: 'Karna dan Arjuna; panah Pasopati.', url: 'https://journal.isi.ac.id/index.php/wayang/article/download/3148/1342' },
  { id: 'ardhi', citation: 'Ardhi, B., Bahari, N., & Adi, S. P. (2018). Karakter Bima sebagai sumber inspirasi dalam karya seni grafis. Wayang Nusantara, 2(1), 28-39.', note: 'Bima: gada dan kuku Pancanaka.', url: 'https://journal.isi.ac.id/index.php/wayang/article/download/2999/1171' },
  { id: 'fidelia', citation: 'Fidelia, R., & Pratama, D. (2018). Busana kerajaan tokoh Gatotkaca wayang kulit purwa gaya Surakarta. Visual Heritage, 1(1), 78-81.', note: 'Karna menggugurkan Gatotkaca.', url: 'https://jim.unindra.ac.id/index.php/vhdkv/article/download/18/38' },
  { id: 'vayoga', citation: 'Vayoga, B. R., Suyanto, & Subiyantoro, S. (2019). Character education values as reflected by Gatotkaca dress properties in Surakarta puppetry style. E-Journal of Cultural Studies, 12(1), 22-28.', url: 'https://ojs.unud.ac.id/index.php/ecs/article/download/53676/31843' },
  { id: 'wyth', citation: 'Wyth, M. (2023, 20 November). Nilai-nilai Kementerian Keuangan dalam filosofi pewayangan. DJKN, KPKNL Jakarta III.', note: 'Bacaan populer (opini penulis): Pandawa dan ayah dewanya.', url: 'https://www.djkn.kemenkeu.go.id/kpknl-jakarta3/baca-artikel/16601/Nilai-nilai-Kementerian-Keuangan-dalam-Filosofi-Pewayangan.html' },
  { id: 'banjar', citation: 'Mujiyat, & Sondari, K. (2002). Album Banjar shadow puppet. Kementerian Kebudayaan dan Pariwisata.', note: 'Jamus Kalimasada (tradisi Banjar, dipakai sebagai pembanding).' },
];
