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
      width={452}
      height={140}
      className={onDark ? 'h-14 w-auto sm:h-16' : 'h-12 w-auto sm:h-14 lg:h-16'}
    />
  )

  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label={`${site.name} – Home`}>
      {onDark ? <span className="rounded-2xl bg-white px-4 py-3 shadow-card">{img}</span> : img}
    </Link>
  )
}
