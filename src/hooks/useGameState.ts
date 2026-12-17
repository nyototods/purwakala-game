import { useState } from 'react';
import { arriveLines, endingLines, introLines, walks } from '../data/story';
import { ARRIVE_VIDEO } from '../data/videos';
import { wayangList } from '../data/wayang';
import type { Line, Phase, Progress, Question } from '../types/game';
import { useLocalProgress } from './useLocalProgress';

const fresh: Progress = { part: 'walk', index: 0, discovered: [], quizResults: {} };

export function useGameState() {
  const [saved, setSaved] = useLocalProgress<Progress | null>('nara.progress.v3', null);
  const [progress, setProgress] = useState<Progress>(fresh);
  const [phase, setPhase] = useState<Phase>('menu');
  const [lineIndex, setLineIndex] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [asked, setAsked] = useState<string[]>([]);
  const [videoDone, setVideoDone] = useState(false);
  /** naik tiap mulai/lanjut supaya video dimuat dari awal */
  const [run, setRun] = useState(0);

  const walk = walks[Math.min(progress.index, walks.length - 1)]!;
  const current = wayangList[Math.min(progress.index, wayangList.length - 1)]!;

  const lines: Line[] =
    phase === 'intro' ? introLines
    : phase === 'walk' ? walk.lines
    : phase === 'arrive' ? arriveLines
    : phase === 'talk' ? current.talk
    : phase === 'answer' ? question?.answer ?? []
    : phase === 'ending' ? endingLines
    : [];

  const goto = (next: Phase) => { setPhase(next); setLineIndex(0); };
  const commit = (next: Progress) => { setProgress(next); setSaved(next); };

  /** masuk ke satu bagian cerita dan menyimpannya */
  const enter = (part: Progress['part'], index: number, base: Progress = progress) => {
    const next: Progress = { ...base, part, index };
    if (part === 'wayang') {
      const id = wayangList[index]!.id;
      if (!next.discovered.includes(id)) next.discovered = [...next.discovered, id];
    }
    commit(next);
    setAsked([]);
    setQuestion(null);
    setVideoDone(false);
    goto(part === 'wayang' ? 'box' : part === 'done' ? 'ending' : part);
  };

  const start = () => { commit(fresh); setRun((r) => r + 1); goto('intro'); };

  const resume = () => {
    if (!saved) return start();
    setRun((r) => r + 1);
    // jaga-jaga kalau data tersimpan lebih panjang dari cerita sekarang
    const max = saved.part === 'walk' ? walks.length - 1 : wayangList.length - 1;
    enter(saved.part, Math.min(saved.index, max), saved);
  };

  const nextWalk = () => (progress.index + 1 < walks.length ? enter('walk', progress.index + 1) : enter('arrive', 0));
  const nextWayang = () => (progress.index + 1 < wayangList.length ? enter('wayang', progress.index + 1) : enter('done', 0));

  /** akhir rangkaian dialog saat ini */
  const finishLines = () => {
    if (phase === 'intro') enter('walk', 0);
    else if (phase === 'walk') nextWalk();
    else if (phase === 'arrive') enter('wayang', 0);
    else if (phase === 'talk' || phase === 'answer') goto('ask');
  };

  const advance = () => {
    if (lineIndex < lines.length - 1) setLineIndex(lineIndex + 1);
    // saat jalan, tunggu videonya selesai dulu
    else if (!(phase === 'walk' || (phase === 'arrive' && ARRIVE_VIDEO)) || videoDone) finishLines();
  };

  return {
    phase, progress, saved, walk, current, lines, lineIndex, asked, run, videoDone,
    start, resume, advance,
    skip: finishLines,
    ask: (q: Question) => { setQuestion(q); setAsked((a) => (a.includes(q.id) ? a : [...a, q.id])); goto('answer'); },
    finishAsking: () => (current.quiz ? goto('quiz') : nextWayang()),
    nextWayang,
    openTalk: () => goto('talk'),
    recordQuiz: (firstTry: boolean) => commit({ ...progress, quizResults: { ...progress.quizResults, [current.id]: firstTry } }),
    endVideo: () => setVideoDone(true),
    toMenu: () => goto('menu'),
    restartPart: () => { setRun((r) => r + 1); enter(progress.part, progress.index); },
  };
}
