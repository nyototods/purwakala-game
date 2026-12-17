import { useEffect, useState } from 'react';
import type { Settings } from '../../types/game';

interface Props {
  name: string;
  text: string;
  speed: Settings['textSpeed'];
  onTyped: () => void;
  onNext: () => void;
  /** dipanggil tiap huruf baru muncul (untuk bunyi blip wayang) */
  onChar?: (index: number) => void;
}

/** Nama lebih dari 6 huruf memakai frame dengan tab nama yang lebih panjang. */
export function nameFrame(name: string) {
  const wide = name.length > 6;
  return { box: wide ? 'frame-box-wide' : 'frame-box', tab: wide ? 'w-[29.45cqw]' : 'w-[21.7cqw]' };
}

/** Kotak dialog memakai frame dari Figma (public/ui/textBox.webp). Beri `key` unik per baris. */
export function DialogueBox({ name, text, speed, onTyped, onNext, onChar }: Props) {
  const [count, setCount] = useState(0);
  const done = speed === 'instan' || count >= text.length;

  useEffect(() => {
    if (done) { onTyped(); return; }
    if (count > 0) onChar?.(count - 1);
    const t = setTimeout(() => setCount((c) => c + 1), speed === 'cepat' ? 10 : 24);
    return () => clearTimeout(t);
  }, [count, done, speed]);

  // ketukan pertama menyelesaikan teks, ketukan kedua lanjut
  const tap = () => (done ? onNext() : setCount(text.length));
  const frame = nameFrame(name);

  return (
    <div className="relative w-full px-[2.5cqw] pb-[2.5cqw]">
      <button type="button" data-dialogue onClick={tap}
        className={`${frame.box} relative block w-full cursor-pointer px-[6.5cqw] pb-[8.5cqw] pt-[10cqw] text-left text-ink focus-visible:outline-2 focus-visible:outline-mustard`}>
        <span className={`absolute left-[8.9cqw] top-[1.7cqw] grid h-[7.2cqw] ${frame.tab} place-items-center font-display text-[3.7cqw] font-extrabold leading-none text-white text-shadow`}>
          {name}
        </span>
        <span className="grid min-h-[17cqw] text-[length:var(--dialogue-size)] font-bold leading-[1.5]">
          {/* teks penuh tersembunyi menjaga tinggi kotak tetap stabil */}
          <span className="invisible col-start-1 row-start-1" aria-hidden="true">{text}</span>
          <span className="col-start-1 row-start-1" aria-hidden="true">{done ? text : text.slice(0, count)}</span>
          <span className="sr-only">{text}</span>
        </span>
        {done && <span aria-hidden="true" className="tap-hint absolute bottom-[8.2cqw] right-[7cqw] text-[3.4cqw] font-extrabold text-[#9b2d22]">▼</span>}
      </button>
    </div>
  );
}
