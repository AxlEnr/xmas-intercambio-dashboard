import type { ButtonHTMLAttributes } from 'react';

const TONES = {
  berry: 'bg-berry text-snow hover:bg-[#b81f2f]',
  gold: 'bg-gold text-ink hover:bg-[#f0c02d]',
  ghost: 'bg-transparent text-snow outline outline-2 -outline-offset-2 outline-snow/60 hover:bg-snow/10',
} as const;

export function Button({
  tone = 'gold',
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof TONES }) {
  return (
    <button
      type="button"
      {...rest}
      className={`min-h-12 cursor-pointer px-5 py-3 font-display text-xl uppercase leading-none disabled:cursor-not-allowed disabled:opacity-50 ${TONES[tone]} ${className}`}
    />
  );
}
