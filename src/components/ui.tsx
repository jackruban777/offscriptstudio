import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode, ElementType } from 'react'

export interface Prefill {
  service?: string
  note?: string
  nonce: number
}
export type EnquireFn = (p: { service?: string; note?: string }) => void

/** The signature mark: a short orange rule used as list marker, eyebrow marker and the full stop on every headline. */
export function Dash({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`inline-block shrink-0 bg-orange ${className}`} />
}

export function Logo({ dark = false }: { dark?: boolean }) {
  const base = dark ? '#F7F5EF' : '#242424'
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="26" height="24" viewBox="0 0 26 24" aria-hidden fill="none">
        <rect x="1" y="1.5" width="15" height="21" stroke={base} strokeWidth="1.5" />
        <rect x="10" y="7" width="15" height="7" fill="#FF6538" />
        <line x1="1" y1="19" x2="25" y2="19" stroke={base} strokeWidth="1.5" />
      </svg>
      <span className={`font-display text-[1.125rem] font-semibold tracking-[0.04em] ${dark ? 'text-paper' : 'text-charcoal'}`} style={{ fontStretch: '90%' }}>
        OFFSCRIPT STUDIO
      </span>
    </span>
  )
}

/** Renders a headline and swaps its trailing full stop for the orange rule. */
export function Title({
  as: Tag = 'h2', children, className = '',
}: { as?: ElementType; children: string; className?: string }) {
  const text = children.trim()
  const hasStop = text.endsWith('.')
  const body = hasStop ? text.slice(0, -1) : text
  return (
    <Tag className={`display ${className}`}>
      {body}
      {hasStop && <Dash className="ml-[0.1em] h-[0.07em] w-[0.36em] min-h-[3px] min-w-4" />}
    </Tag>
  )
}

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

type Variant = 'primary' | 'accent' | 'outline' | 'light' | 'outline-light'
const variants: Record<Variant, string> = {
  primary: 'bg-charcoal text-paper hover:bg-orange hover:text-ink',
  accent: 'bg-orange text-ink hover:bg-charcoal hover:text-paper',
  outline: 'border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-paper',
  light: 'bg-paper text-ink hover:bg-orange',
  'outline-light': 'border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink',
}

interface BtnProps {
  children: ReactNode
  variant?: Variant
  size?: 'sm' | 'md'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  external?: boolean
  className?: string
  arrow?: boolean
}
export function Button({ children, variant = 'primary', size = 'md', href, onClick, type = 'button', disabled, external, className = '', arrow = true }: BtnProps) {
  const cls = `group inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 ease-studio disabled:cursor-not-allowed disabled:opacity-60 ${
    size === 'sm' ? 'h-9 px-4 text-sm' : 'h-12 px-6 text-[0.95rem]'
  } ${variants[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowUpRight aria-hidden size={16} strokeWidth={1.5} className="transition-transform duration-200 ease-studio group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </>
  )
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  )
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
