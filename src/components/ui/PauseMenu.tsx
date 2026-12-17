import { Button } from './Button';
import { Modal } from './Modal';

interface Props { onResume: () => void; onRestart: () => void; onSettings: () => void; onMenu: () => void }

export function PauseMenu({ onResume, onRestart, onSettings, onMenu }: Props) {
  const item = (label: string, onClick: () => void) => (
    <Button variant="choice" className="!justify-center" onClick={onClick}>{label}</Button>
  );
  return (
    <Modal title="Jeda" onClose={onResume}>
      {item('Lanjutkan', onResume)}
      {item('Ulangi bagian ini', onRestart)}
      {item('Pengaturan', onSettings)}
      {item('Menu utama', onMenu)}
    </Modal>
  );
}
