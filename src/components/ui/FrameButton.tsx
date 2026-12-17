import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** true = frame merah (aksi utama) */
  red?: boolean;
  /** nama file ikon di public/icons/, tanpa .svg */
  icon?: string;
};

/** Tombol memakai frame kosong dari Figma (btn.webp / btnRed.webp); teks dan ikon diisi di sini. */
export function FrameButton({ red = false, icon, className = '', children, ...props }: Props) {
  return (
    <button
      type="button"
      className={`${red ? 'frame-btn-red text-[#FBEBD0]' : 'frame-btn text-ink'} flex w-full cursor-pointer items-center justify-center gap-[2cqw] font-display text-[clamp(15px,4.4cqw,22px)] font-extrabold leading-none transition duration-150 enabled:hover:brightness-110 enabled:active:scale-[.97] disabled:cursor-default disabled:opacity-45 disabled:saturate-50 focus-visible:outline-2 focus-visible:outline-gold ${className}`}
      {...props}
    >
      {icon && (
        <span aria-hidden="true" className={`mask-icon size-[1.35em] shrink-0 ${red ? 'text-gold' : 'text-ink'}`}
          style={{ ['--icon' as string]: `url(/icons/${icon}.svg)` }} />
      )}
      <span>{children}</span>
    </button>
  );
}
