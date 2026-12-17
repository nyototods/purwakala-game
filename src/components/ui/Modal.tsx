import { X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  /** true hanya kalau tekanan dimulai di backdrop, supaya geser dari dalam panel tidak menutup */
  const pressedOutside = useRef(false);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close.current(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      // fokus keyboard berputar di dalam modal
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>('button:not(:disabled)'));
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === panel.current)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); previous?.focus(); };
  }, []);

  return (
    <motion.div
      className="absolute inset-0 z-40 grid place-items-center bg-[#17141f]/50 backdrop-blur-[3px] p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      onPointerDown={(e) => { pressedOutside.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (e.target === e.currentTarget && pressedOutside.current) onClose(); }}
    >
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[19rem] max-h-full overflow-y-auto rounded-2xl border border-cream/20 bg-navy-deep/70 backdrop-blur-md p-4 text-cream outline-none flex flex-col gap-2">
        <button type="button" onClick={onClose} aria-label="Tutup"
          className="absolute top-2 right-2 size-11 grid place-items-center rounded-full cursor-pointer text-cream/60 transition hover:text-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-mustard">
          <X size={18} />
        </button>
        <h2 className="mb-2 px-10 pt-1 text-center font-display text-lg font-bold tracking-wide">{title}</h2>
        {children}
      </div>
    </motion.div>
  );
}
