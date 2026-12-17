import { motion } from 'motion/react';
import { useState } from 'react';

interface Props {
  src: string;
  alt: string;
  className?: string;
  /** gelapkan sedikit saat bukan yang bicara */
  dim?: boolean;
  flip?: boolean;
  /** tampil (true) atau memudar (false) */
  shown?: boolean;
  /** pergeseran awal saat muncul, dalam % tinggi sprite */
  rise?: number;
  /** gerak naik-turun tipis supaya terasa hidup */
  drift?: boolean;
}

export function CharacterSprite({ src, alt, className = '', dim = false, flip = false, shown = true, rise = 4, drift = false }: Props) {
  const [failed, setFailed] = useState<string | undefined>(undefined);
  const missing = failed === src;
  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      initial={{ opacity: 0, y: `${rise}%` }}
      animate={{ opacity: shown ? 1 : 0, y: shown ? '0%' : `${rise}%` }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`size-full transition-[filter] duration-500 ${dim ? 'brightness-[.72] saturate-75' : ''} ${drift ? 'sprite-drift' : ''}`}>
        {missing ? (
          <div className="grid size-full place-items-center rounded-t-full border border-dashed border-mustard/70 bg-navy-deep/60 p-2 text-center text-xs font-bold text-cream">
            {alt}<br />(gambar belum ada)
          </div>
        ) : (
          <motion.img
            key={src}
            src={src}
            alt={alt}
            onError={() => setFailed(src)}
            className="size-full object-contain object-bottom drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)]"
            style={{ transform: flip ? 'scaleX(-1)' : undefined }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </div>
    </motion.div>
  );
}
