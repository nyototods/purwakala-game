import type { VideoSegment } from '../types/game';

// FOOTAGE: taruh file di public/videos/ dengan nama persis seperti di bawah (lihat README).
// Intro di pintu masuk memakai foto (public/bg/pintu.webp), jadi tidak ada videonya.
export const videos: VideoSegment[] = [
  { id: 'jalan-1', src: '/videos/02-jalan.mp4', start: 0 },
  { id: 'jalan-2', src: '/videos/03-jalan.mp4', start: 0 },
  { id: 'ruang-wayang', src: '/videos/04-ruang-wayang.mp4', start: 0 },
];

// false = tanpa video 04: setelah 03-jalan layar memudar langsung ke foto ruang (room.webp).
// true = putar public/videos/04-ruang-wayang.mp4 dulu.
export const ARRIVE_VIDEO = false;
