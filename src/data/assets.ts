import type { Expression } from '../types/game';

// GANTI NARA DI SINI: timpa file di public/nara/ (WebP/PNG transparan, kanvas 1300x2000,
// kaki di tepi bawah dan di tengah). Nama file = nama ekspresi.
export const bodies: Record<Expression, string> = {
  happy: '/nara/happy.webp',
  curious: '/nara/curious.webp',
  surprised: '/nara/surprised.webp',
  thinking: '/nara/thinking.webp',
  confused: '/nara/confused.webp',
};

export const backgrounds = {
  pintu: '/bg/pintu.webp',
  room: '/bg/room.webp',
  desktop: '/bg/desktop.webp',
};

/** Lebar:tinggi foto ruang. Dipakai untuk menggeser foto antar etalase. */
export const roomAspect = 2576 / 1932;
