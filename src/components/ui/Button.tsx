import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'choice' | 'dialog' | 'hud';

const styles: Record<Variant, string> = {
  primary: 'min-h-12 px-6 rounded-full bg-terracotta text-white font-extrabold border border-cream/60',
  secondary: 'min-h-12 px-6 rounded-full bg-navy-deep/70 text-cream font-extrabold border border-cream/40',
  choice: 'min-h-12 w-full px-4 py-2 rounded-lg bg-navy-deep/65 text-cream font-bold text-left border border-cream/20 hover:border-cream/70',
  // pilihan jawaban: bilah gelap yang memudar ke kanan
  dialog: 'min-h-12 w-full px-4 py-2 rounded-sm bg-gradient-to-r from-navy-deep/90 via-navy-deep/80 to-navy-deep/35 text-cream font-bold text-left border-y border-cream/30 hover:border-cream hover:-translate-x-1',
  hud: 'h-10 min-w-10 px-2 rounded-full bg-navy-deep/55 text-cream text-sm font-extrabold border border-cream/30 hover:border-cream/80',
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 cursor-pointer transition duration-150 hover:brightness-110 active:scale-95 disabled:cursor-default disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-mustard ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
