export type Expression = 'happy' | 'curious' | 'surprised' | 'thinking' | 'confused';

export interface Line {
  speaker: 'nara' | 'wayang';
  text: string;
  /** hanya untuk Nara */
  expression?: Expression;
  /** jalur file voice over, mis. '/voice/intro-01.mp3' */
  voice?: string;
}

export interface Question {
  id: string;
  label: string;
  answer: Line[];
}

export interface Quiz {
  prompt: string;
  choices: string[];
  /** mulai dari 0 */
  correctIndex: number;
  explanation: string;
  hint: string;
}

export interface Wayang {
  id: string;
  name: string;
  /** cutout transparan untuk ngobrol */
  image: string;
  /** foto etalase museum yang muncul lebih dulu */
  box: string;
  /** balik gambar supaya menghadap ke Nara (kiri) */
  flip?: boolean;
  /** keterangan singkat di atas foto etalase */
  caption: string;
  talk: Line[];
  questions: Question[];
  quiz?: Quiz;
}

export interface VideoSegment {
  id: string;
  src: string;
  /** detik */
  start: number;
  /** detik saat berhenti; kosongkan = sampai akhir video */
  checkpoint?: number;
}

export interface Source {
  id: string;
  citation: string;
  note?: string;
  url?: string;
}

export type Phase = 'menu' | 'intro' | 'walk' | 'arrive' | 'box' | 'talk' | 'ask' | 'answer' | 'quiz' | 'ending';

export interface Progress {
  part: 'walk' | 'arrive' | 'wayang' | 'done';
  index: number;
  discovered: string[];
  /** true = benar pada percobaan pertama */
  quizResults: Record<string, boolean>;
}

export interface Settings {
  /** voice over dan efek suara */
  sound: boolean;
  /** musik latar */
  music: boolean;
  textSpeed: 'normal' | 'cepat' | 'instan';
  largeText: boolean;
  reduceMotion: boolean;
}
