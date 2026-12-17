import { motion } from 'motion/react';
import type { Question } from '../../types/game';

interface Props { questions: Question[]; asked: string[]; onAsk: (q: Question) => void; onDone: () => void; doneLabel: string; prompt: string }

export function OptionButton({ label, onClick, icon, disabled, faded, plain }: {
  label: string; onClick?: () => void; icon?: 'correct' | 'wrong'; disabled?: boolean; faded?: boolean; plain?: boolean;
}) {
  // "plain" = frame tanpa ikon obrolan; ikon benar/salah diletakkan di posisi ikon yang sama
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`${plain ? 'frame-opt' : 'frame-opt-chat'} relative flex w-full cursor-pointer items-center py-[1.2cqw] pl-[27cqw] pr-[8cqw] text-left font-bold text-[#F3E6CF] transition duration-300 enabled:hover:brightness-125 enabled:active:scale-[.985] disabled:cursor-default ${faded ? 'opacity-45' : ''}`}
      style={{ fontSize: 'clamp(13px, 3.7cqw, 19px)', paddingLeft: 'calc(var(--h) * 1.9)' }}>
      {icon && (
        <span aria-hidden="true" className="mask-icon absolute top-1/2 size-[calc(var(--h)*.5)] -translate-y-1/2 text-gold"
          style={{ left: 'calc(var(--h) * 0.98)', ['--icon' as string]: `url(/icons/icon${icon === 'correct' ? 'Correct' : 'Wrong'}.svg)` }} />
      )}
      <span className="leading-tight">{label}</span>
    </button>
  );
}

export function ChoicePanel({ questions, asked, onAsk, onDone, doneLabel, prompt }: Props) {
  const items = [
    ...questions.map((q) => ({ key: q.id, label: q.label, seen: asked.includes(q.id), run: () => onAsk(q) })),
    ...(asked.length ? [{ key: 'done', label: doneLabel, seen: false, run: onDone }] : []),
  ];
  return (
    <div className="flex flex-col gap-[2.2cqw] px-[3.5cqw] pb-[4cqw]">
      <p className="self-start rounded-full bg-black/55 px-[3.5cqw] py-[1cqw] text-[3.4cqw] font-extrabold text-cream backdrop-blur-sm">{prompt}</p>
      {items.map((it, i) => (
        <motion.div key={it.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07, duration: 0.4 }}>
          <OptionButton label={it.label} onClick={it.run} faded={it.seen} />
        </motion.div>
      ))}
    </div>
  );
}
