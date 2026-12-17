import { useCallback, useEffect } from 'react';
import { MUSIC, playSfx, setMusicVolume, unlockAudio, type SfxName } from '../lib/audio';

/** Efek suara dari public/audio/ (lihat src/lib/audio.ts). tap = blip pelan bernada rendah. */
export type Sfx = SfxName | 'tap';

export function useSfx(enabled: boolean) {
  return useCallback((name: Sfx) => {
    if (!enabled) return;
    if (name === 'tap') playSfx('blip', 0.75, 0.7);
    else playSfx(name);
  }, [enabled]);
}

/** Musik latar: satu lagu untuk menu dan permainan, pelan, turun saat Nara bicara, berhenti saat tab ditinggal. */
export function useMusic(enabled: boolean, duck: boolean) {
  useEffect(() => {
    const apply = (seconds?: number) => {
      const volume = !enabled || document.hidden ? 0 : duck ? MUSIC.duck : MUSIC.volume;
      setMusicVolume(volume, seconds);
    };
    apply(duck ? 0.4 : 1.5);
    // browser baru mengizinkan suara sesudah ketukan pertama
    const unlock = () => { unlockAudio(); apply(2.5); };
    const onVisible = () => apply(document.hidden ? 0.3 : 1.5);
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [enabled, duck]);
}
