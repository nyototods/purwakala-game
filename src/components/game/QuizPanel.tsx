import { motion } from 'motion/react';
import { useState } from 'react';
import { quizFeedback, type QuizFeedback } from '../../data/story';
import type { Quiz } from '../../types/game';
import { OptionButton } from './ChoicePanel';
import { FrameButton } from '../ui/FrameButton';

interface Props {
  quiz: Quiz;
  onResult: (firstTry: boolean) => void;
  onSound: (name: 'correct' | 'wrong') => void;
  /** voice over Nara sesudah menjawab: benar, salah (masih ada kesempatan), atau gagal (kesempatan habis) */
  onVoice: (kind: QuizFeedback) => void;
  onContinue: () => void;
}

/** Kartu teks kecil dengan frame dialog dari Figma. */
function Note({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="frame-box relative px-[6.5cqw] pb-[8.5cqw] pt-[10cqw] text-ink">
      <span className="absolute left-[8.9cqw] top-[1.7cqw] grid h-[7.2cqw] w-[21.7cqw] place-items-center font-display text-[3.7cqw] font-extrabold leading-none text-white text-shadow">{name}</span>
      <p className="text-[length:var(--dialogue-size)] font-bold leading-[1.5]">{children}</p>
    </div>
  );
}

export function QuizPanel({ quiz, onResult, onSound, onVoice, onContinue }: Props) {
  const [tries, setTries] = useState<number[]>([]);
  const correct = tries[tries.length - 1] === quiz.correctIndex;
  const finished = correct || tries.length >= 2;
  const feedback: QuizFeedback = correct ? 'benar' : finished ? 'gagal' : 'salah';

  const pick = (i: number) => {
    const next = [...tries, i];
    setTries(next);
    onSound(i === quiz.correctIndex ? 'correct' : 'wrong');
    onVoice(i === quiz.correctIndex ? 'benar' : next.length >= 2 ? 'gagal' : 'salah');
    if (i === quiz.correctIndex || next.length >= 2) onResult(i === quiz.correctIndex && next.length === 1);
  };

  return (
    <div className="relative flex flex-col gap-[2.2cqw] px-[3.5cqw] pb-[4cqw]">
      <Note name="Kuis">{quiz.prompt}</Note>
      {quiz.choices.map((c, i) => {
        const wrong = tries.includes(i) && i !== quiz.correctIndex;
        const right = finished && i === quiz.correctIndex;
        const untouched = !wrong && !right;
        return (
          <OptionButton key={c} label={c} onClick={() => pick(i)} disabled={finished || wrong}
            plain={!untouched} icon={right ? 'correct' : wrong ? 'wrong' : undefined}
            faded={untouched && finished} />
        );
      })}
      {/* tanggapan Nara cukup lewat voice over; teksnya hanya untuk pembaca layar (juga naskah VO) */}
      <p aria-live="polite" className="sr-only">
        {tries.length === 0 ? '' : quizFeedback(quiz, feedback)}
      </p>
      {finished && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <FrameButton red onClick={onContinue}>Lanjut</FrameButton>
        </motion.div>
      )}
    </div>
  );
}
