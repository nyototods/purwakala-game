import { useCallback, useEffect, useRef, useState } from 'react';
import type { VideoSegment } from '../types/game';

export type VideoStatus = 'loading' | 'ready' | 'blocked' | 'error';

interface Options {
  segment: VideoSegment;
  /** true = video seharusnya berjalan */
  active: boolean;
  /** berubah = muat ulang segmen dari awal */
  run: number;
  onCheckpoint: () => void;
}

export function useVideoPlayback({ segment, active, run, onCheckpoint }: Options) {
  const ref = useRef<HTMLVideoElement>(null);
  const fired = useRef(false);
  const [status, setStatus] = useState<VideoStatus>('loading');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    fired.current = false;
    setPaused(false);
    setStatus('loading');
    const v = ref.current;
    if (!v) return;
    v.load();
  }, [segment.id, segment.src, run]);

  const play = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    v.play().then(() => setStatus('ready')).catch((e: DOMException) => {
      // browser menahan autoplay: minta pemain mengetuk
      if (e.name === 'NotAllowedError') setStatus('blocked');
    });
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || status === 'loading' || status === 'error') return;
    if (active && !paused && !fired.current) play();
    else v.pause();
  }, [active, paused, status, play]);

  const reach = () => {
    if (fired.current || !active) return;
    fired.current = true;
    ref.current?.pause();
    onCheckpoint();
  };

  const events = {
    onLoadedMetadata: () => { if (ref.current) ref.current.currentTime = segment.start; },
    onCanPlay: () => setStatus((s) => (s === 'loading' ? 'ready' : s)),
    onError: () => setStatus('error'),
    onEnded: reach,
    onTimeUpdate: () => {
      const v = ref.current;
      const stopAt = segment.checkpoint;
      if (v && stopAt !== undefined && v.currentTime >= stopAt) reach();
    },
  };

  return {
    ref, status, paused, events, play,
    togglePause: () => setPaused((p) => !p),
    skip: reach,
  };
}
