import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useVideoPlayback, type VideoStatus } from '../../hooks/useVideoPlayback';
import type { VideoSegment } from '../../types/game';

interface Props {
  segment: VideoSegment;
  run: number;
  active: boolean;
  muted: boolean;
  /** false = jangan tampilkan pesan apa pun (video baru dimuat di belakang layar) */
  noisy: boolean;
  onCheckpoint: () => void;
  /** status dikirim ke atas supaya pesan dan tombolnya bisa tampil di atas lapisan ketuk */
  onStatus: (status: VideoStatus, play: () => void) => void;
  onDuration: (seconds: number) => void;
}

export function VideoPlayer({ segment, run, active, muted, noisy, onCheckpoint, onStatus, onDuration }: Props) {
  const v = useVideoPlayback({ segment, run, active, onCheckpoint });
  useEffect(() => { onStatus(v.status, v.play); }, [v.status, v.play]);
  return (
    <div className="absolute inset-0">
      {/* footage 9:16 mengisi panggung 9:16; muncul halus begitu frame pertama siap */}
      <motion.video initial={{ opacity: 0 }} animate={{ opacity: v.status === 'loading' ? 0 : 1 }} transition={{ duration: 0.9, ease: 'easeInOut' }} ref={v.ref} src={segment.src} playsInline preload="auto" muted={muted}
        className="absolute inset-0 size-full object-cover"
        {...v.events}
        onLoadedMetadata={(e) => { v.events.onLoadedMetadata(); onDuration(e.currentTarget.duration); }} />

      {noisy && v.status === 'loading' && <p className="absolute inset-0 grid place-items-center font-bold text-cream animate-pulse">Memuat video…</p>}
    </div>
  );
}
