import { ChevronLeft, ChevronRight, Lock, RotateCw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { backgrounds, bodies } from '../../data/assets';
import { catatan } from '../../data/catatan';
import { disclaimer, museumSource, sources } from '../../data/credits';
import { galeri, type AsetItem } from '../../data/galeri';
import { wayangList } from '../../data/wayang';
import type { Sfx } from '../../hooks/useSfx';
import type { Progress } from '../../types/game';
import { CharacterSprite } from '../game/CharacterSprite';
import { FrameButton } from '../ui/FrameButton';

interface MenuProps {
  canContinue: boolean;
  wide: boolean;
  onStart: () => void;
  onContinue: () => void;
  onSettings: () => void;
  onPustaka: () => void;
  onCatatan: () => void;
  /** true = cerita belum pernah ditamatkan: tombol tetap ada, isinya terkunci */
  catatanLocked: boolean;
}

/** Karakter menu: tiga frame ditumpuk. Napas = seluruh tumpukan, kedip dan melirik = pergantian frame. */
function IdleNara({ className }: { className: string }) {
  return (
    <div className={`pointer-events-none absolute select-none ${className}`} style={{ aspectRatio: '1000 / 1189' }}>
      <div className="idle-breathe relative size-full">
        <img src="/menu/idle1.webp" alt="Nara" className="absolute inset-0 size-full" draggable={false} />
        <img src="/menu/idle2.webp" alt="" aria-hidden="true" className="idle-blink absolute inset-0 size-full opacity-0" draggable={false} />
        <img src="/menu/idle3.webp" alt="" aria-hidden="true" className="idle-glance absolute inset-0 size-full opacity-0" draggable={false} />
      </div>
    </div>
  );
}

export function MainMenu({ canContinue, wide, onStart, onContinue, onSettings, onPustaka, onCatatan, catatanLocked }: MenuProps) {
  const buttons = (
    <motion.div className="flex w-full flex-col gap-[min(2.4cqw,12px)]" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}>
      <FrameButton red icon="iconNewGame" onClick={onStart}>Mulai</FrameButton>
      <FrameButton icon="iconContinue" disabled={!canContinue} onClick={onContinue}>Lanjutkan</FrameButton>
      <FrameButton icon="iconCatatan" onClick={onCatatan} aria-label={catatanLocked ? 'Catatan Nara (terkunci)' : 'Catatan Nara'}>
        <span className="flex items-center gap-[1.5cqw]">Catatan Nara{catatanLocked && <Lock aria-hidden="true" className="size-[0.85em] opacity-60" strokeWidth={2.4} />}</span>
      </FrameButton>
      <FrameButton icon="iconSettings" onClick={onSettings}>Pengaturan</FrameButton>
      <FrameButton icon="iconDaftarPustaka" onClick={onPustaka}>Daftar Pustaka</FrameButton>
    </motion.div>
  );
  const logo = <img src="/menu/logo.svg" alt="Purwakala: Echoes of Time" className="w-full drop-shadow-[0_4px_14px_rgba(0,0,0,.55)]" draggable={false} />;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img src="/menu/bg.webp" alt="" aria-hidden="true" className={`absolute inset-0 size-full object-cover ${wide ? '' : 'object-[28%_50%]'}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25" />
      {wide ? (
        <>
          <IdleNara className="bottom-[-3%] left-[3%] h-[90%]" />
          {/* logo dan tombol satu kolom: sumbu tengah sama, tinggi menyesuaikan layar */}
          <div className="absolute inset-y-0 right-[6%] flex w-[min(33vw,520px)] flex-col items-center justify-center gap-[clamp(12px,5vh,48px)] py-[4vh]">
            <motion.div className="w-full max-w-[calc(40vh*1.87)]" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>{logo}</motion.div>
            <div className="w-[min(25vw,340px)]">{buttons}</div>
          </div>
        </>
      ) : (
        <>
          <IdleNara className="bottom-[-1%] left-[-14%] h-[50%]" />
          <motion.div className="absolute left-1/2 top-[6%] w-[80%] -translate-x-1/2" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>{logo}</motion.div>
          <div className="absolute bottom-[6%] right-[5%] w-[56%]">{buttons}</div>
        </>
      )}
    </div>
  );
}

/** Latar foto ruang yang diburamkan untuk layar non-permainan. */
function RoomBackdrop() {
  return (
    <>
      <img src={backgrounds.room} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-110 object-cover blur-md brightness-[.45]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />
    </>
  );
}

/** Kepala halaman: tombol kembali dan judul. */
function PageHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header className="flex items-center gap-[3cqw] p-[3.5cqw] pb-[2.5cqw]">
      <div className="w-[30cqw] shrink-0"><FrameButton onClick={onBack}>Kembali</FrameButton></div>
      <h1 className="font-display text-[6cqw] font-extrabold leading-none text-gold text-shadow">{title}</h1>
    </header>
  );
}

const fade = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.3 } };

export function Pustaka({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'pustaka' | 'aset'>('pustaka');
  const [open, setOpen] = useState<AsetItem | null>(null);
  return (
    <div className="absolute inset-0 overflow-hidden bg-black text-cream">
      <RoomBackdrop />
      <div className="relative flex h-full flex-col">
        <PageHeader title={tab === 'pustaka' ? 'Daftar Pustaka' : 'Aset Visual'} onBack={onBack} />
        <div role="tablist" className="grid grid-cols-2 gap-[2.4cqw] px-[3.5cqw] pb-[3cqw]">
          <FrameButton role="tab" aria-selected={tab === 'pustaka'} red={tab === 'pustaka'} icon="iconDaftarPustaka" onClick={() => setTab('pustaka')}>Pustaka</FrameButton>
          <FrameButton role="tab" aria-selected={tab === 'aset'} red={tab === 'aset'} icon="iconAset" onClick={() => setTab('aset')}>Aset</FrameButton>
        </div>
        <div className="relative flex-1 overflow-y-auto px-[3.5cqw] pb-[6cqw]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} {...fade}>
              {tab === 'pustaka' ? <PustakaList /> : <AsetGallery onOpen={setOpen} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence>
        {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  );
}

function PustakaList() {
  return (
    <>
      <ul className="flex flex-col gap-[2.6cqw]">
        {sources.map((s) => (
          <li key={s.id} className="rounded-[2.5cqw] border border-gold/40 bg-[#F6EAD7] p-[3.5cqw] text-[3.5cqw] leading-snug text-ink shadow-lg">
            <p className="font-bold">{s.citation}</p>
            {s.note && <p className="mt-[1.2cqw] italic text-brown">{s.note}</p>}
            {s.url && (
              <a href={s.url} target="_blank" rel="noreferrer noopener"
                className="mt-[2cqw] inline-block rounded-full bg-ink px-[3.5cqw] py-[1.2cqw] text-[3.2cqw] font-extrabold text-gold">Buka tautan ↗</a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-[4cqw] space-y-[1.5cqw] rounded-[2.5cqw] border border-cream/25 bg-black/50 p-[3.5cqw] text-[3.3cqw] leading-snug">
        <p>{disclaimer}</p>
        <p>Sumber lokasi: Museum Ranggawarsita.</p>
        <p className="text-cream/70">{museumSource}</p>
      </div>
    </>
  );
}

/** Kotak gambar dengan alas kotak-kotak tipis supaya bagian transparan terlihat. */
function AsetThumb({ item, onOpen }: { item: AsetItem; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-[2.5cqw] border border-gold/40 bg-[#F6EAD7] text-left text-ink shadow-lg transition active:scale-[.98] focus-visible:outline-2 focus-visible:outline-gold">
      <span className="checker relative block aspect-square">
        <img src={item.src} alt="" loading="lazy" draggable={false} className="absolute inset-[3cqw] size-[calc(100%-6cqw)] object-contain transition duration-300 group-hover:scale-105" />
      </span>
      <span className="flex-1 border-t border-gold/30 px-[2.5cqw] py-[1.8cqw] text-[3.2cqw] font-bold leading-tight">{item.title}</span>
    </button>
  );
}

function AsetGallery({ onOpen }: { onOpen: (item: AsetItem) => void }) {
  if (galeri.length === 0) {
    return <p className="rounded-[2.5cqw] border border-dashed border-gold/50 bg-black/50 p-[4cqw] text-center text-[3.5cqw]">Belum ada aset. Taruh gambar di folder <code>galeri/</code>.</p>;
  }
  return (
    <>
      <p className="mb-[3.5cqw] text-[3.3cqw] leading-snug text-cream/80">Aset visual yang dibuat untuk game ini. Ketuk gambar untuk melihat lebih besar.</p>
      <div className="flex flex-col gap-[5cqw]">
        {galeri.map((k) => (
          <section key={k.title}>
            <h2 className="mb-[2.2cqw] flex items-center gap-[2cqw] font-display text-[4.6cqw] font-extrabold text-gold text-shadow">
              {k.title}<span className="h-px flex-1 bg-gold/35" /><span className="font-sans text-[3cqw] font-bold text-cream/60">{k.items.length}</span>
            </h2>
            <div className="grid grid-cols-2 gap-[2.6cqw]">
              {k.items.map((item) => <AsetThumb key={item.src} item={item} onOpen={() => onOpen(item)} />)}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

/** Gambar aset diperbesar, menutupi seluruh layar. */
function Lightbox({ item, onClose }: { item: AsetItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={item.title}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-[2cqw] bg-black/85 px-[5cqw] pb-[6cqw] pt-[16cqw] backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
      onClick={onClose}>
      <motion.div className="checker relative min-h-0 w-full flex-1 rounded-[3cqw] border border-gold/40"
        initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.97 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
        <img src={item.src} alt={item.title} draggable={false} className="absolute inset-[4cqw] size-[calc(100%-8cqw)] object-contain" />
      </motion.div>
      <p className="mt-[1cqw] font-display text-[5cqw] font-extrabold leading-none text-gold">{item.title}</p>
      <p className="text-[3cqw] text-cream/60">{item.file}</p>
      <button type="button" autoFocus onClick={onClose} aria-label="Tutup"
        className="absolute right-[3.5cqw] top-[3.5cqw] grid size-11 cursor-pointer place-items-center rounded-full bg-cream/15 text-cream transition hover:bg-cream/25 focus-visible:outline-2 focus-visible:outline-gold">
        <X size={20} />
      </button>
    </motion.div>
  );
}

// ---------- Catatan Nara: selalu ada di menu, isinya terbuka sesudah cerita ditamatkan ----------

interface CatatanProps { locked: boolean; results: Record<string, boolean>; onBack: () => void; onSound: (name: Sfx) => void }

export function Catatan({ locked, results, onBack, onSound }: CatatanProps) {
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const go = (next: number | null, d = 1) => { onSound('tap'); setDir(d); setIndex(next); };
  const w = index === null ? null : wayangList[index]!;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black text-cream">
      <RoomBackdrop />
      <div className="relative flex h-full flex-col">
        <PageHeader title="Catatan Nara" onBack={index === null ? onBack : () => go(null, -1)} />
        <div className="relative flex-1 overflow-y-auto px-[3.5cqw] pb-[6cqw]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            {w === null ? (
              <motion.div key="index" {...fade}>
                <div className={`mb-[3.5cqw] flex items-center gap-[3cqw] rounded-[2.5cqw] border bg-black/50 p-[3cqw] ${locked ? 'border-gold/60' : 'border-cream/25'}`}>
                  <CharacterSprite src={locked ? bodies.thinking : bodies.happy} alt="" className="h-[22cqw] w-[13cqw] shrink-0" />
                  {locked ? (
                    <p className="text-[3.4cqw] font-bold leading-snug">Halamannya masih kosong. <span className="text-gold">Tamatkan petualangan</span> bareng aku dulu, nanti semua yang kita pelajari dari sepuluh wayang suket aku tulis di sini!</p>
                  ) : (
                    <p className="text-[3.4cqw] font-bold leading-snug">Semua yang kita pelajari dari sepuluh wayang suket, aku tulis di sini. Ketuk satu tokoh untuk membaca catatannya.</p>
                  )}
                </div>
                <ol className="grid grid-cols-2 gap-[2.6cqw]">
                  {wayangList.map((wy, i) => (
                    <li key={wy.id}>
                      <button type="button" onClick={() => go(i)} disabled={locked} aria-label={locked ? `Catatan ${i + 1} terkunci` : undefined}
                        className="paper group relative flex w-full cursor-pointer flex-col items-center overflow-hidden rounded-[2.5cqw] border border-gold/40 px-[2cqw] pb-[2.4cqw] pt-[3cqw] text-ink shadow-lg transition enabled:active:scale-[.98] disabled:cursor-default disabled:saturate-50 focus-visible:outline-2 focus-visible:outline-gold">
                        <span className="absolute left-[2.2cqw] top-[1.6cqw] font-display text-[3.2cqw] font-extrabold text-brown/70">{String(i + 1).padStart(2, '0')}</span>
                        {!locked && results[wy.id] && <span className="absolute right-[2cqw] top-[1.8cqw] mask-icon size-[4.2cqw] text-[#2f7a3a]" style={{ ['--icon' as string]: 'url(/icons/iconCorrect.svg)' }} title="Kuis benar sekali coba" />}
                        {locked ? (
                          <>
                            {/* siluet: bentuknya terlihat, isinya belum */}
                            <span className="relative grid h-[30cqw] w-full place-items-center">
                              <img src={wy.image} alt="" loading="lazy" draggable={false} className="absolute inset-0 size-full object-contain opacity-25 brightness-0" />
                              <span className="relative grid size-[9cqw] place-items-center rounded-full bg-ink/80 text-gold shadow-md"><Lock className="size-[4.4cqw]" strokeWidth={2.4} /></span>
                            </span>
                            <span className="mt-[1.5cqw] font-display text-[4.2cqw] font-extrabold leading-none text-brown/60">? ? ?</span>
                            <span className="mt-[1cqw] text-center text-[2.8cqw] leading-tight text-brown/70">Terkunci</span>
                          </>
                        ) : (
                          <>
                            <img src={wy.image} alt="" loading="lazy" draggable={false} className="h-[30cqw] w-full object-contain drop-shadow-[0_4px_6px_rgba(59,33,25,.35)] transition duration-300 group-hover:-translate-y-[1cqw]" />
                            <span className="mt-[1.5cqw] font-display text-[4.2cqw] font-extrabold leading-none">{wy.name}</span>
                            <span className="mt-[1cqw] line-clamp-2 text-center text-[2.8cqw] leading-tight text-brown">{catatan[wy.id]?.ringkas}</span>
                          </>
                        )}
                      </button>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ) : (
              <motion.article key={w.id} initial={{ opacity: 0, x: 24 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 * dir }} transition={{ duration: 0.3 }}
                className="paper rounded-[3cqw] border border-gold/50 p-[4.5cqw] text-ink shadow-xl">
                <div className="flex items-end gap-[3cqw] border-b-2 border-dashed border-brown/30 pb-[3cqw]">
                  <img src={w.image} alt={w.name} draggable={false} className="h-[42cqw] w-[30cqw] shrink-0 object-contain drop-shadow-[0_6px_8px_rgba(59,33,25,.35)]" />
                  <div className="min-w-0 pb-[1cqw]">
                    <p className="font-display text-[3.2cqw] font-extrabold text-brown/70">Etalase {String(index! + 1).padStart(2, '0')} / {wayangList.length}</p>
                    <h2 className="font-display text-[8cqw] font-extrabold leading-none">{w.name}</h2>
                    <p className="mt-[1.5cqw] text-[3.4cqw] italic leading-snug text-brown">{catatan[w.id]?.ringkas}</p>
                  </div>
                </div>
                <ul className="mt-[3.5cqw] flex flex-col gap-[2.2cqw] text-[3.6cqw] font-semibold leading-snug">
                  {catatan[w.id]?.fakta.map((f) => (
                    <li key={f} className="flex gap-[2cqw]"><span aria-hidden="true" className="mt-[0.4em] size-[1.6cqw] shrink-0 rotate-45 bg-[#9b2d22]" />{f}</li>
                  ))}
                </ul>
                {w.quiz && (
                  <NoteBox title="Kuis" badge={results[w.id] ? 'Benar sekali coba' : undefined}>
                    <p className="font-bold">{w.quiz.prompt}</p>
                    <p className="mt-[1cqw]"><span className="font-extrabold text-[#2f7a3a]">Jawaban: {w.quiz.choices[w.quiz.correctIndex]}.</span> {w.quiz.explanation}</p>
                  </NoteBox>
                )}
                <p className="mt-[3.5cqw] text-[2.9cqw] leading-snug text-brown/80">Sumber: {catatan[w.id]?.sumber}</p>
                <nav className="mt-[4cqw] grid grid-cols-2 gap-[2.4cqw]">
                  <FrameButton disabled={index === 0} onClick={() => go(index! - 1, -1)}>
                    <span className="flex items-center gap-[1cqw]"><ChevronLeft className="size-[1.2em]" />{index! > 0 ? wayangList[index! - 1]!.name : 'Awal'}</span>
                  </FrameButton>
                  <FrameButton disabled={index === wayangList.length - 1} onClick={() => go(index! + 1)}>
                    <span className="flex items-center gap-[1cqw]">{index! < wayangList.length - 1 ? wayangList[index! + 1]!.name : 'Akhir'}<ChevronRight className="size-[1.2em]" /></span>
                  </FrameButton>
                </nav>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function NoteBox({ title, badge, children }: { title: string; badge?: string; children: ReactNode }) {
  return (
    <div className="mt-[4cqw] rounded-[2.5cqw] border border-brown/30 bg-[#ead6bb]/70 p-[3.2cqw] text-[3.4cqw] leading-snug">
      <p className="mb-[1.2cqw] flex items-center justify-between gap-[2cqw] font-display text-[3.6cqw] font-extrabold text-[#9b2d22]">
        {title}
        {badge && <span className="rounded-full bg-[#2f7a3a] px-[2.2cqw] py-[0.6cqw] font-sans text-[2.7cqw] font-bold text-white">✓ {badge}</span>}
      </p>
      {children}
    </div>
  );
}

interface EndingProps { progress: Progress; line: string; onNext?: () => void; onReplay: () => void; onMenu: () => void; onCatatan: () => void }

export function Ending({ progress, line, onNext, onReplay, onMenu, onCatatan }: EndingProps) {
  const quizTotal = wayangList.filter((w) => w.quiz).length;
  const firstTry = Object.values(progress.quizResults).filter(Boolean).length;
  return (
    <div className="absolute inset-0 overflow-hidden bg-black text-cream">
      <RoomBackdrop />
      <div className="relative h-full overflow-y-auto">
        <div className="mx-auto flex min-h-full max-w-md flex-col justify-center gap-[3.5cqw] p-[5cqw]">
          <h1 className="text-center font-display text-[8cqw] font-extrabold leading-none text-gold text-shadow">Misi selesai!</h1>
          <CharacterSprite src={bodies.happy} alt="Nara" className="mx-auto h-[34cqw] w-[22cqw] shrink-0" />
          <button type="button" onClick={onNext} className="cursor-pointer border-y border-gold/50 bg-black/55 px-[5cqw] py-[4cqw] text-center text-[4cqw] font-bold text-cream">
            {line} {onNext && <span className="text-gold">▼</span>}
          </button>
          <dl className="grid grid-cols-2 gap-[3cqw] text-center">
            <div className="rounded-[2.5cqw] border border-cream/25 bg-black/55 p-[3cqw]"><dt className="text-[3.3cqw]">Wayang ditemui</dt><dd className="font-display text-[8cqw] font-extrabold text-gold">{progress.discovered.length}/{wayangList.length}</dd></div>
            <div className="rounded-[2.5cqw] border border-cream/25 bg-black/55 p-[3cqw]"><dt className="text-[3.3cqw]">Kuis benar sekali coba</dt><dd className="font-display text-[8cqw] font-extrabold text-gold">{firstTry}/{quizTotal}</dd></div>
          </dl>
          <ul className="grid grid-cols-2 gap-1 rounded-[2.5cqw] border border-cream/25 bg-black/55 p-[3cqw] text-[3.4cqw] font-bold">
            {wayangList.filter((w) => progress.discovered.includes(w.id)).map((w) => <li key={w.id}>◆ {w.name}</li>)}
          </ul>
          <div className="rounded-[2.5cqw] border border-gold/50 bg-black/55 p-[3cqw] text-center">
            <p className="mb-[2.4cqw] text-[3.4cqw] font-bold"><span className="text-gold">Catatan Nara</span> terbuka! Semua yang kita pelajari ada di sana, juga dari menu utama.</p>
            <FrameButton red icon="iconCatatan" onClick={onCatatan}>Buka Catatan Nara</FrameButton>
          </div>
          <FrameButton onClick={onReplay}>Main lagi</FrameButton>
          <FrameButton onClick={onMenu}>Menu utama</FrameButton>
        </div>
      </div>
    </div>
  );
}

export function RotateHint() {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-navy-deep p-6 text-center text-cream">
      <RotateCw size={40} />
      <p className="font-display text-2xl font-extrabold">Putar HP-mu ya</p>
      <p>Petualangan ini lebih enak dilihat dalam posisi tegak.</p>
    </div>
  );
}
