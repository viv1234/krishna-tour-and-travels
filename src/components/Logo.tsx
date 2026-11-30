import { Link } from 'react-router-dom'
import { site } from '../config/site'

interface LogoProps {
  /** Placed on a dark background – the logo is shown on a white card so it stays legible */
  onDark?: boolean
  className?: string
}

/** Brand logo, loaded from `site.logoUrl`. */
export default function Logo({ onDark = false, className = '' }: LogoProps) {
  const img = (
    <img
      src={onDark ? site.logoUrlLarge : site.logoUrl}
      alt={`${site.name} logo`}
      width={283}
      height={200}
      className={onDark ? 'h-28 w-auto' : 'h-[4.25rem] w-auto lg:h-[5.25rem]'}
    />
  )

  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label={`${site.name} – Home`}>
      {onDark ? <span className="rounded-2xl bg-white px-5 py-3 shadow-card">{img}</span> : img}
    </Link>
  )
}
