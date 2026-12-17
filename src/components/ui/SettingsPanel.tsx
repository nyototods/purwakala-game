import type { Settings } from '../../types/game';
import { Button } from './Button';
import { Modal } from './Modal';

interface Props { settings: Settings; onChange: (s: Settings) => void; onClose: () => void }

const speeds: Settings['textSpeed'][] = ['normal', 'cepat', 'instan'];

export function SettingsPanel({ settings, onChange, onClose }: Props) {
  const row = (label: string, value: string, next: Partial<Settings>) => (
    <Button variant="choice" className="!justify-between" onClick={() => onChange({ ...settings, ...next })}>
      <span>{label}</span><span className="text-mustard capitalize">{value}</span>
    </Button>
  );
  const nextSpeed = speeds[(speeds.indexOf(settings.textSpeed) + 1) % speeds.length]!;
  return (
    <Modal title="Pengaturan" onClose={onClose}>
      {row('Musik', settings.music ? 'Nyala' : 'Mati', { music: !settings.music })}
      {row('Suara & efek', settings.sound ? 'Nyala' : 'Mati', { sound: !settings.sound })}
      {row('Kecepatan teks', settings.textSpeed, { textSpeed: nextSpeed })}
      {row('Ukuran teks', settings.largeText ? 'Besar' : 'Normal', { largeText: !settings.largeText })}
      {row('Kurangi animasi', settings.reduceMotion ? 'Ya' : 'Tidak', { reduceMotion: !settings.reduceMotion })}
    </Modal>
  );
}
