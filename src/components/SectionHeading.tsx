import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  text?: ReactNode
  align?: 'center' | 'left'
  light?: boolean
  className?: string
}

export default function SectionHeading({ eyebrow, title, text, align = 'center', light = false, className = '' }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? '!text-gold-300' : ''}`}>
          <span className="h-px w-6 bg-current" />
          {eyebrow}
          {centered && <span className="h-px w-6 bg-current" />}
        </span>
      )}
      <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] ${light ? '!text-white' : ''}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-slate-600'}`}>{text}</p>}
    </Reveal>
  )
}
