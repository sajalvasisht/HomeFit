export function Eyebrow({ children, tone = 'coral' as 'coral' | 'lilac' | 'mint' }: { children: string; tone?: 'coral' | 'lilac' | 'mint' }) {
  const tones = {
    coral: 'text-coral bg-coral-soft/80 border-coral/20',
    lilac: 'text-lilac bg-lilac-soft/80 border-lilac/20',
    mint: 'text-mint bg-mint-soft/80 border-mint/20',
  }
  return (
    <p
      className={`mb-3 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] ${tones[tone]}`}
    >
      {children}
    </p>
  )
}
