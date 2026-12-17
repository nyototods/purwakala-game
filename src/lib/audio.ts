// SEMUA MUSIK DAN EFEK SUARA. File ada di public/audio/.
// Memakai Web Audio supaya volume bisa diatur juga di iPhone (di sana volume <audio> tidak bisa diubah).

/** volume musik latar: dasar, saat Nara bicara (diturunkan), dan saat ganti lagu/mulai */
export const MUSIC = { src: '/audio/bacgroundMusic.mp3', volume: 0.2, duck: 0.07 };

/** offset = detik awal bunyi di file (melewati hening di depan), length = panjang yang diputar */
const SFX = {
  blip: { src: '/audio/sfxDialogueBlip.mp3', offset: 0.03, length: 0.1, gain: 1.6 },
  whop: { src: '/audio/sfxTransitionWhop.mp3', offset: 0.08, length: 0.25, gain: 0.45 },
  wush: { src: '/audio/sfxTransitionWush.mp3', offset: 0.6, length: 0.65, gain: 0.55 },
  correct: { src: '/audio/sfxCorrectAnswer.mp3', offset: 0.22, length: 0.7, gain: 0.5 },
  wrong: { src: '/audio/sfxWrongAnswer.mp3', offset: 0.06, length: 0.5, gain: 0.45 },
} as const;
export type SfxName = keyof typeof SFX;

let ctx: AudioContext | null = null;
const buffers = new Map<string, AudioBuffer>();
const loading = new Map<string, Promise<void>>();

function context() {
  if (!ctx) {
    try { ctx = new AudioContext(); } catch { return null; }
    for (const s of Object.values(SFX)) void load(s.src);
  }
  return ctx;
}

function load(src: string) {
  if (!ctx) return Promise.resolve();
  let p = loading.get(src);
  if (!p) {
    const ac = ctx;
    p = fetch(src).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b))
      .then((buf) => { buffers.set(src, buf); }).catch(() => { /* file belum ada: diam */ });
    loading.set(src, p);
  }
  return p;
}

/** Dipanggil saat ketukan pertama: browser baru mengizinkan suara sesudah ada interaksi. */
export function unlockAudio() {
  const ac = context();
  if (ac && ac.state !== 'running') void ac.resume();
  return ac;
}

/** Putar efek suara. rate = tinggi nada (1 = asli), volume = pengali tambahan. */
export function playSfx(name: SfxName, rate = 1, volume = 1) {
  const ac = context();
  if (!ac || ac.state !== 'running') return;
  const s = SFX[name];
  const buf = buffers.get(s.src);
  if (!buf) return;
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = rate;
  const gain = ac.createGain();
  const t = ac.currentTime;
  const end = t + s.length / rate;
  gain.gain.setValueAtTime(s.gain * volume, t);
  gain.gain.setValueAtTime(s.gain * volume, end - 0.03);
  gain.gain.linearRampToValueAtTime(0, end); // ekor dipotong halus, tanpa bunyi klik
  src.connect(gain).connect(ac.destination);
  src.start(t, s.offset, s.length + 0.02);
}

// ---- musik latar ----
let music: { el: HTMLAudioElement; gain: GainNode } | null = null;

/** Atur volume musik (0 = diam) dengan transisi halus. Lagu dibuat sekali lalu diulang terus. */
export function setMusicVolume(volume: number, seconds = 1.2) {
  const ac = context();
  if (!ac) return;
  if (!music) {
    if (volume === 0) return;
    const el = new Audio(MUSIC.src);
    el.loop = true;
    el.preload = 'auto';
    const gain = ac.createGain();
    gain.gain.value = 0;
    ac.createMediaElementSource(el).connect(gain).connect(ac.destination);
    music = { el, gain };
  }
  const { el, gain } = music;
  const t = ac.currentTime;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setValueAtTime(gain.gain.value, t);
  gain.gain.linearRampToValueAtTime(volume, t + seconds);
  if (volume > 0) { if (el.paused) void el.play().catch(() => {}); }
  else setTimeout(() => { if (gain.gain.value < 0.001) el.pause(); }, seconds * 1000 + 50);
}
