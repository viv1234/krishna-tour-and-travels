import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface PageHeroProps {
  title: ReactNode
  subtitle: string
  image: string
  crumb: string
}

/** Banner used at the top of inner pages. */
export default function PageHero({ title, subtitle, image, crumb }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[420px] items-end overflow-hidden pb-14 pt-36 sm:min-h-[480px] sm:pb-20 lg:pt-44">
      <img src={image} alt="" className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-950/90 via-royal-950/55 to-royal-950/30" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="animate-fade-up flex items-center gap-1.5 text-sm text-white/70">
          <Link to="/" className="hover:text-gold-300">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gold-300">{crumb}</span>
        </nav>
        <h1 className="animate-fade-up mt-4 max-w-3xl text-4xl font-semibold leading-tight !text-white [animation-delay:100ms] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="animate-fade-up mt-4 max-w-2xl text-base text-white/80 [animation-delay:200ms] sm:text-lg">{subtitle}</p>
      </div>
    </section>
  )
}
