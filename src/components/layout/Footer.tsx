import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-paper-3/80 bg-white/60 px-4 py-16 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-display text-xl font-semibold text-ink">VIBE</div>
          <p className="mt-3 max-w-md text-sm text-muted">
            Smart progressions for home training — not medical advice. Move well, sleep enough, eat like you love
            yourself.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-semibold text-muted">
          <Link className="transition hover:text-coral" to="/progressions">
            Progressions
          </Link>
          <Link className="transition hover:text-coral" to="/splits">
            Splits
          </Link>
          <Link className="transition hover:text-coral" to="/library">
            Library
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl text-center text-xs text-muted md:text-left">
        © {new Date().getFullYear()} VIBE · Built for living-room athletes.
      </div>
    </footer>
  )
}
