import { EyeOff, Menu, Pause, Play, SkipForward } from 'lucide-react';
import { Button } from '../ui/Button';

interface Props {
  quest: string | null;
  auto: boolean;
  canSkip: boolean;
  onMenu: () => void;
  onAuto: () => void;
  onHide: () => void;
  onSkip: () => void;
}

export function Hud({ quest, auto, canSkip, onMenu, onAuto, onHide, onSkip }: Props) {
  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-2 p-[3cqw]">
      <div className="flex items-center gap-2">
        <Button variant="hud" onClick={onMenu} aria-label="Menu jeda"><Menu size={18} /></Button>
        {quest && (
          <p className="flex items-center gap-2 border-l-2 border-gold bg-gradient-to-r from-black/60 to-transparent py-1 pl-2 pr-4 text-[3.5cqw] font-extrabold text-cream">{quest}</p>
        )}
      </div>
      <div className="flex gap-1.5">
        <Button variant="hud" onClick={onAuto} aria-pressed={auto} className={auto ? '!border-gold !text-gold' : ''}>
          {auto ? <Pause size={14} /> : <Play size={14} />} Auto
        </Button>
        <Button variant="hud" onClick={onHide} aria-label="Sembunyikan tampilan"><EyeOff size={18} /></Button>
        <Button variant="hud" onClick={onSkip} disabled={!canSkip} aria-label="Lewati"><SkipForward size={18} /></Button>
      </div>
    </header>
  );
}
