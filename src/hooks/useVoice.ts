import { useEffect, useRef, useState } from 'react';

/** none = tidak ada suara (tanpa file atau suara dimatikan), failed = file belum ada / gagal diputar */
export type VoiceStatus = 'none' | 'playing' | 'ended' | 'failed';

/** Memutar voice over untuk baris yang sedang tampil. */
export function useVoice(src: string | undefined, lineKey: string, enabled: boolean, paused: boolean): VoiceStatus {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<VoiceStatus>('none');

  useEffect(() => {
    if (!src || !enabled) { setStatus('none'); return; }
    const a = new Audio(src);
    audio.current = a;
    setStatus('playing');
    const ended = () => setStatus('ended');
    const failed = () => setStatus('failed'); // file belum ada: game tetap jalan dengan tempo baca biasa
    a.addEventListener('ended', ended);
    a.addEventListener('error', failed);
    a.play().catch((e: DOMException) => {
      // dijeda karena baris berganti cepat bukan kegagalan
      if (e.name !== 'AbortError') failed();
    });
    return () => { a.pause(); a.removeEventListener('ended', ended); a.removeEventListener('error', failed); audio.current = null; };
  }, [src, lineKey, enabled]);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    if (paused) a.pause();
    else if (!a.ended) void a.play().catch(() => {});
  }, [paused]);

  return status;
}
