import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Link, type LinkProps } from 'react-router-dom'
import { useCallback, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'

const spring = { stiffness: 380, damping: 28, mass: 0.32 }

type Base = {
  children: ReactNode
  variant?: 'primary' | 'soft' | 'ghost'
  magnetic?: boolean
  className?: string
}

export type ButtonProps =
  | (Base &
      ButtonHTMLAttributes<HTMLButtonElement> & {
        to?: undefined
      })
  | (Base &
      Omit<LinkProps, 'className' | 'children'> & {
        to: string
      })

export function Button(props: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, spring)
  const sy = useSpring(my, spring)
  const magnetic = props.magnetic ?? false

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!magnetic || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      const px = ((e.clientX - r.left) / r.width - 0.5) * 2
      const py = ((e.clientY - r.top) / r.height - 0.5) * 2
      mx.set(px * 12)
      my.set(py * 8)
    },
    [magnetic, mx, my],
  )

  const onLeave = useCallback(() => {
    mx.set(0)
    my.set(0)
  }, [mx, my])

  const variant = props.variant ?? 'primary'
  const className = props.className ?? ''

  const base =
    'relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-semibold tracking-tight transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac'

  const variants = {
    primary:
      'bg-ink text-paper shadow-float hover:shadow-lift border border-ink/10 hover:-translate-y-0.5 active:translate-y-0',
    soft:
      'bg-coral-soft text-coral border border-coral/20 shadow-card hover:border-coral/40 hover:-translate-y-0.5',
    ghost:
      'bg-white/70 text-ink border border-paper-3/80 backdrop-blur-md hover:bg-white hover:border-lilac/25',
  }[variant]

  const inner = (children: ReactNode) => (
    <>
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <span className="absolute -left-1/3 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      </span>
      <motion.span
        style={{ x: magnetic ? sx : 0, y: magnetic ? sy : 0 }}
        className="relative z-10 flex items-center gap-2"
      >
        {children}
      </motion.span>
    </>
  )

  const cls = `${base} ${variants} group ${className}`

  if ('to' in props && props.to) {
    const { children, to, ...linkRest } = props
    return (
      <div ref={ref} className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave}>
        <Link to={to} className={cls} {...linkRest}>
          {inner(children)}
        </Link>
      </div>
    )
  }

  const { children, type, ...btnRest } = props as Base & ButtonHTMLAttributes<HTMLButtonElement>

  return (
    <div ref={ref} className="inline-block" onMouseMove={onMove} onMouseLeave={onLeave}>
      <button type={type ?? 'button'} className={cls} {...btnRest}>
        {inner(children)}
      </button>
    </div>
  )
}
