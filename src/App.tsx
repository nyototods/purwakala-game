import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CharacterSprite } from './components/game/CharacterSprite';
import { ChoicePanel } from './components/game/ChoicePanel';
import { DialogueBox } from './components/game/DialogueBox';
import { Hud } from './components/game/Hud';
import { QuizPanel } from './components/game/QuizPanel';
import { VideoPlayer } from './components/game/VideoPlayer';
import { Catatan, Ending, MainMenu, Pustaka, RotateHint } from './components/layout/screens';
import { PauseMenu } from './components/ui/PauseMenu';
import { SettingsPanel } from './components/ui/SettingsPanel';
import { backgrounds, bodies, roomAspect } from './data/assets';
import { askPrompt, walks, type QuizFeedback } from './data/story';
import { ARRIVE_VIDEO, videos } from './data/videos';
import { blipPitch, roomSection, wayangList } from './data/wayang';
import { useElementSize } from './hooks/useElementSize';
import { useGameState } from './hooks/useGameState';
import { useLocalProgress } from './hooks/useLocalProgress';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useMusic, useSfx } from './hooks/useSfx';
import { playSfx } from './lib/audio';
import { useVoice } from './hooks/useVoice';
import { Button } from './components/ui/Button';
import type { VideoStatus } from './hooks/useVideoPlayback';
import type { Expression, Settings } from './types/game';

const defaults: Settings = { sound: true, music: true, textSpeed: 'normal', largeText: false, reduceMotion: false };
const ease = [0.4, 0, 0.2, 1] as const;
/** posisi geser foto ruang untuk tiap bagian: kiri, tengah, kanan */
const roomPan = [0, 0.5, 1];

/** true selama `on`, dan tetap true `ms` milidetik sesudahnya (untuk transisi keluar) */
function useLinger(on: boolean, ms: number) {
  const [lingering, setLingering] = useState(on);
  useEffect(() => {
    if (on) { setLingering(true); return; }
    const t = setTimeout(() => setLingering(false), ms);
    return () => clearTimeout(t);
  }, [on, ms]);
  return on || lingering;
}

export default function App() {
  const game = useGameState();
  const [storedSettings, setSettings] = useLocalProgress<Settings>('nara.settings.v1', defaults);
  // pengaturan lama (sebelum ada Musik) tetap terbaca
  const settings: Settings = { ...defaults, ...storedSettings };
  /** Catatan Nara terbuka permanen sesudah cerita pernah ditamatkan */
  const [catatanOpen, setCatatanOpen] = useLocalProgress<boolean>('nara.catatan.v1', false);
  const [overlay, setOverlay] = useState<'pause' | 'settings' | null>(null);
  const [page, setPage] = useState<'pustaka' | 'catatan' | null>(null);
  const pustaka = page !== null;
  const [auto, setAuto] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [typed, setTyped] = useState('');
  const [videoDur, setVideoDur] = useState<number | null>(null);
  const [videoState, setVideoState] = useState<{ status: VideoStatus; play: () => void }>({ status: 'loading', play: () => {} });
  const sfx = useSfx(settings.sound);
  const wide = useMediaQuery('(orientation: landscape) and (min-width: 900px) and (min-height: 501px)');
  // hanya HP yang dimiringkan, bukan jendela laptop yang pendek
  const tooShort = useMediaQuery('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
  const [stageRef, stage] = useElementSize<HTMLDivElement>();

  const { phase, current, lines, lineIndex, progress } = game;
  const line = lines[lineIndex];
  const lineKey = `${game.run}-${phase}-${progress.index}-${lineIndex}-${line?.text}`;
  const frozen = overlay !== null || tooShort;
  const voice = useVoice(line?.voice, lineKey, settings.sound, frozen);
  const speaking = voice === 'playing';
  const [quizSpeaking, setQuizSpeaking] = useState(false);
  // musik latar pelan, dan makin pelan saat Nara bicara
  useMusic(settings.music, speaking || quizSpeaking);

  const walking = phase === 'walk' || (phase === 'arrive' && ARRIVE_VIDEO);
  const quest = phase === 'talk' || phase === 'ask' || phase === 'answer' || phase === 'quiz';
  const roomPhase = phase === 'box' || quest || (phase === 'arrive' && !ARRIVE_VIDEO);
  const choosing = phase === 'ask' || phase === 'quiz';

  // ---- video ----
  // tanpa video 04: tahan frame terakhir 03-jalan selama memudar ke foto ruang (tidak memuat file yang tidak ada)
  const segmentId = phase === 'walk' ? game.walk.videoId : phase === 'intro' ? walks[0]!.videoId
    : ARRIVE_VIDEO ? 'ruang-wayang' : walks[walks.length - 1]!.videoId;
  const segment = videos.find((v) => v.id === segmentId) ?? videos[0]!;
  useEffect(() => setVideoDur(null), [segment.id]);
  const videoMounted = useLinger(phase === 'intro' || walking, 1200);

  // ---- maju otomatis: saat jalan selalu (diatur agar pas dengan durasi video), di bagian lain hanya kalau Auto menyala ----
  const advance = useRef(game.advance);
  advance.current = game.advance;
  useEffect(() => {
    if (!line || typed !== lineKey || speaking || frozen || hidden || !(auto || walking)) return;
    const typing = line.text.length * 24;
    const paced = walking && videoDur ? Math.min(9000, Math.max(1600, (videoDur * 1000) / lines.length - typing)) : 1100 + line.text.length * 35;
    // video jalan sudah habis: sisa baris dipercepat, baris terakhir langsung dissolve ke scene berikutnya
    const afterVideo = walking && game.videoDone;
    // voice selesai diputar: jeda pendek; file voice belum ada: tempo baca biasa
    const wait = voice === 'ended' ? 600
      : afterVideo && lineIndex === lines.length - 1 ? 400
      : afterVideo ? Math.min(paced, 1100 + line.text.length * 35)
      : paced;
    const t = setTimeout(() => advance.current(), wait);
    return () => clearTimeout(t);
  }, [typed, lineKey, speaking, frozen, hidden, auto, walking, game.videoDone, videoDur, lineIndex, lines.length, voice]);

  // ---- voice over tanggapan kuis: public/voice/kuis-<benar|salah|gagal>.mp3, sama untuk semua wayang ----
  const quizVoice = useRef<HTMLAudioElement | null>(null);
  const playQuizVoice = (kind: QuizFeedback) => {
    quizVoice.current?.pause();
    if (!settings.sound) return;
    const a = new Audio(`/voice/kuis-${kind}.mp3`);
    quizVoice.current = a;
    const stop = () => { if (quizVoice.current === a) setQuizSpeaking(false); };
    a.addEventListener('ended', stop);
    a.addEventListener('error', stop);
    // jeda sedikit supaya bunyi benar/salah terdengar dulu
    setTimeout(() => { if (quizVoice.current === a) { setQuizSpeaking(true); void a.play().catch(stop); } }, 350);
  };
  useEffect(() => { if (phase !== 'quiz') { quizVoice.current?.pause(); quizVoice.current = null; setQuizSpeaking(false); } }, [phase]);

  // ---- efek suara transisi: etalase muncul = "whop", etalase berubah jadi wayang = "wush" ----
  useEffect(() => {
    if (phase === 'box') { const t = setTimeout(() => sfx('whop'), 250); return () => clearTimeout(t); }
  }, [phase, progress.index]);
  const openTalk = () => { sfx('wush'); game.openTalk(); };

  // ---- suara wayang: bunyi blip saat teks muncul, nadanya beda tiap tokoh ----
  const lastBlip = useRef(0);
  const blip = (i: number) => {
    if (!settings.sound || !line || line.speaker !== 'wayang' || !/[\p{L}\p{N}]/u.test(line.text[i] ?? '')) return;
    const now = performance.now();
    if (now - lastBlip.current < 75) return;
    lastBlip.current = now;
    playSfx('blip', (blipPitch[current.id] ?? 1) * (0.94 + Math.random() * 0.12));
  };

  // ---- pintasan keyboard (desktop) ----
  const nextRef = useRef<() => void>(() => {});
  nextRef.current = () => {
    if (phase === 'box') openTalk();
    else document.querySelector<HTMLButtonElement>('[data-dialogue]')?.click();
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'menu' || pustaka || phase === 'ending') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === 'Escape') { if (overlay === null) setOverlay('pause'); return; }
      if (overlay !== null || tag === 'BUTTON' || tag === 'A') return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); nextRef.current(); }
      else if (e.key === 'a' || e.key === 'A') setAuto((a) => !a);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, pustaka, overlay]);

  // ---- foto ruang: geser antar etalase ----
  const section = roomSection(progress.index);
  const imgW = Math.max(stage.h * roomAspect, stage.w);
  const shift = (imgW - stage.w) * roomPan[section]!;

  // ---- ekspresi Nara ----
  const lastExpression = useRef<Expression>('happy');
  if (line?.speaker === 'nara') lastExpression.current = line.expression ?? 'happy';
  const expression: Expression = phase === 'ask' ? 'curious' : phase === 'quiz' ? 'thinking' : lastExpression.current;

  const wayangTalking = quest && !choosing && line?.speaker === 'wayang';
  const naraTalking = !wayangTalking;

  useEffect(() => { if (phase === 'ending' && !catatanOpen) setCatatanOpen(true); }, [phase]);

  const quitToMenu = () => { setOverlay(null); setHidden(false); game.toMenu(); };

  // ---- isi tiap layar ----
  let screenKey: string;
  let body: React.ReactNode;
  if (page === 'pustaka') {
    screenKey = 'pustaka';
    body = <Pustaka onBack={() => setPage(null)} />;
  } else if (page === 'catatan') {
    screenKey = 'catatan';
    body = <Catatan locked={!catatanOpen} results={game.saved?.quizResults ?? {}} onBack={() => setPage(null)} onSound={sfx} />;
  } else if (phase === 'menu') {
    screenKey = 'menu';
    body = <MainMenu wide={wide} canContinue={!!game.saved} onStart={() => { sfx('tap'); game.start(); }}
      onContinue={game.resume} onSettings={() => setOverlay('settings')} onPustaka={() => setPage('pustaka')}
      onCatatan={() => setPage('catatan')} catatanLocked={!catatanOpen} />;
  } else if (phase === 'ending') {
    screenKey = 'ending';
    body = <Ending progress={progress} line={line?.text ?? ''} onNext={lineIndex < lines.length - 1 ? game.advance : undefined} onReplay={game.start} onMenu={game.toMenu}
      onCatatan={() => { game.toMenu(); setPage('catatan'); }} />;
  } else {
    screenKey = 'game';
    const panel = phase === 'ask' ? (
      <ChoicePanel questions={current.questions} asked={game.asked} prompt={askPrompt} onAsk={(q) => { sfx('tap'); game.ask(q); }} onDone={game.finishAsking}
        doneLabel={current.quiz ? 'Coba kuis-nya!' : progress.index + 1 < wayangList.length ? 'Temui wayang berikutnya' : 'Selesaikan misi'} />
    ) : phase === 'quiz' && current.quiz ? (
      <QuizPanel key={current.id} quiz={current.quiz} onSound={sfx} onVoice={playQuizVoice} onResult={game.recordQuiz} onContinue={game.nextWayang} />
    ) : null;

    body = (
      <div className="absolute inset-0 overflow-hidden bg-black">
        {/* 1. foto pintu masuk */}
        <motion.div className="absolute inset-0 z-0" initial={false}
          animate={{ opacity: phase === 'intro' ? 1 : 0 }} transition={{ duration: 0.8, ease, delay: phase === 'intro' ? 0 : 0.9 }}>
          <img key={game.run} src={backgrounds.pintu} alt="" className="zoom-slow size-full object-cover" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
        </motion.div>

        {/* 2. video jalan */}
        <motion.div className="absolute inset-0 z-10" initial={false}
          animate={{ opacity: walking ? 1 : 0, scale: walking || phase === 'intro' ? 1 : 1.06 }}
          transition={{ opacity: { duration: 0.9, ease, delay: walking ? 0 : 0.9 }, scale: { duration: 2.2, ease: 'easeOut' } }}>
          {/* ganti video = dissolve: video lama menahan frame terakhirnya sampai video baru siap di atasnya */}
          <AnimatePresence initial={false}>
            {videoMounted && (
              <motion.div key={`${segment.id}-${game.run}`} className="absolute inset-0"
                exit={{ opacity: 0, transition: { delay: 1.1, duration: 0.6 } }}>
                <VideoPlayer segment={segment} run={game.run} muted active={walking && !frozen}
                  noisy={walking} onCheckpoint={game.endVideo} onDuration={setVideoDur}
                  onStatus={(status, play) => setVideoState({ status, play })} />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </motion.div>

        {/* 3. foto ruang wayang: diam, hanya bergeser pelan antar etalase */}
        {/* tiba: foto ruang muncul dari sedikit zoom lalu mundur pelan, seperti melangkah masuk */}
        <motion.div className="absolute inset-0 z-20 overflow-hidden" initial={false}
          animate={{ opacity: roomPhase ? 1 : 0, scale: roomPhase ? 1 : 1.08 }}
          transition={{ opacity: { duration: 1.3, ease }, scale: { duration: 2.4, ease: 'easeOut' } }}>
          {stage.w > 0 && (
            <motion.img src={backgrounds.room} alt="" draggable={false}
              className="absolute left-0 top-0 max-w-none" style={{ width: imgW, height: stage.h }}
              initial={false}
              animate={{ x: -shift, filter: phase === 'box' ? 'blur(2px) brightness(.5)' : 'blur(3px) brightness(.72)' }}
              transition={{ x: { duration: 1, ease }, filter: { duration: 0.8 } }} />
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        </motion.div>

        {/* karakter: Nara di kiri (terpotong di bawah), wayang di kanan */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[6cqw] z-[25] overflow-hidden">
          {/* saat memilih (tanya/kuis) panel menutupi bagian bawah: Nara naik sejajar wayang */}
          <motion.div className="absolute inset-0" initial={false} animate={{ y: choosing ? '-11%' : '0%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <CharacterSprite src={bodies[expression]} alt="Nara" shown={phase !== 'box'} dim={!naraTalking && !choosing}
              className="absolute -bottom-[12%] -left-[10%] aspect-[1300/2000] h-[68%]" />
          </motion.div>
          {roomPhase && (
            <CharacterSprite key={current.id} src={current.image} alt={current.name} flip={current.flip} drift shown={quest} rise={7}
              dim={!wayangTalking && !choosing}
              className="absolute -right-[1%] bottom-[24%] h-[46%] w-[56%]" />
          )}
        </div>

        {/* foto etalase museum dulu, lalu memudar ke wayang */}
        <AnimatePresence>
          {phase === 'box' && !hidden && (
            <motion.div key={`box-${current.id}`} className="absolute inset-0 z-30 flex items-center justify-center bg-black/30"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.07, filter: 'blur(14px)' }} transition={{ duration: 0.8, ease }}>
              <img src={current.box} alt={current.caption} draggable={false}
                className="size-full object-contain px-[3cqw] pb-[2cqw] pt-[14cqw] drop-shadow-[0_8px_24px_rgba(0,0,0,.6)]" />
              <div className="absolute inset-x-0 top-[11.5cqw] flex flex-col items-center gap-[1cqw]">
                <p className="rounded-full bg-black/60 px-[4cqw] py-[1.2cqw] font-display text-[4cqw] font-extrabold text-gold backdrop-blur-sm">{current.caption}</p>
                <p className="tap-hint rounded-full bg-black/55 px-[3.2cqw] py-[0.8cqw] text-[3.2cqw] font-bold text-cream backdrop-blur-sm">Ketuk untuk lanjut</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {hidden ? (
          <button type="button" autoFocus onClick={() => setHidden(false)} aria-label="Tampilkan lagi" className="absolute inset-0 z-50 cursor-pointer" />
        ) : (
          <>
            {/* ketuk di mana saja untuk melanjutkan */}
            <div className="absolute inset-0 z-[32]" onClick={() => nextRef.current()} />
            {walking && !game.videoDone && videoState.status === 'error' && (
              <div className="absolute inset-x-0 top-[18%] z-[36] flex justify-center p-4">
                <div className="max-w-xs rounded-xl border border-dashed border-gold bg-black/75 p-4 text-center text-cream">
                  <p className="font-display text-lg font-extrabold">Footage belum tersedia</p>
                  <p className="my-2 text-sm break-all">Taruh file di <code>public{segment.src}</code></p>
                  <Button onClick={game.endVideo}>Lanjut tanpa video</Button>
                </div>
              </div>
            )}
            {walking && !game.videoDone && videoState.status === 'blocked' && !frozen && (
              <div className="absolute inset-x-0 top-1/3 z-[36] flex justify-center">
                <Button onClick={videoState.play}>▶ Ketuk untuk memutar</Button>
              </div>
            )}
            <Hud
              quest={quest || phase === 'box' ? `Wayang ${progress.index + 1}/${wayangList.length}` : null}
              auto={auto} canSkip={!choosing}
              onMenu={() => setOverlay('pause')} onAuto={() => setAuto(!auto)} onHide={() => setHidden(true)} onSkip={game.skip}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] flex max-h-[80%] flex-col justify-end">
              <AnimatePresence mode="wait" initial={false}>
                {panel ? (
                  <motion.div key="panel" className="pointer-events-auto overflow-y-auto" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                    {panel}
                  </motion.div>
                ) : line && phase !== 'box' ? (
                  <motion.div key="dialogue" className="pointer-events-auto" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    <DialogueBox key={lineKey} name={line.speaker === 'wayang' ? current.name : 'Nara'} text={line.text}
                      speed={settings.textSpeed} onTyped={() => setTyped(lineKey)} onNext={game.advance}
                      onChar={line.speaker === 'wayang' ? blip : undefined} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    );
  }

  const fullWidth = screenKey === 'menu' && wide;

  return (
    <MotionConfig reducedMotion={settings.reduceMotion ? 'always' : 'user'}>
      <div className={`relative h-dvh overflow-hidden bg-black ${settings.reduceMotion ? 'reduce-motion' : ''}`}
        style={{ '--dialogue-size': settings.largeText ? 'clamp(17px,4.6cqw,26px)' : 'clamp(14px,3.9cqw,21px)' } as CSSProperties}>
        {/* desktop: sisi kiri-kanan panggung 9:16 diisi latar dari desain */}
        {wide && <img src={backgrounds.desktop} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />}
        <div className="absolute inset-0 flex justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={screenKey} ref={stageRef}
              className={`relative h-full ${wide && !fullWidth ? 'aspect-[9/16] shadow-[0_0_60px_rgba(0,0,0,.7)]' : 'w-full'}`}
              style={{ containerType: 'inline-size' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }}>
              {body}
              {overlay === 'pause' && (
                <PauseMenu onResume={() => setOverlay(null)} onSettings={() => setOverlay('settings')}
                  onRestart={() => { setOverlay(null); game.restartPart(); }} onMenu={quitToMenu} />
              )}
              {overlay === 'settings' && <SettingsPanel settings={settings} onChange={setSettings} onClose={() => setOverlay(null)} />}
              {tooShort && <RotateHint />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
