import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page Not Found', 'The page you are looking for could not be found.')
  return (
    <section className="grid min-h-[80vh] place-items-center bg-sand px-4 pt-28 text-center">
      <div>
        <Compass className="mx-auto h-14 w-14 text-gold-500" />
        <h1 className="mt-6 text-5xl font-semibold">Looks like you took a wrong turn</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">The page you are looking for doesn’t exist. Let’s get you back on the right road.</p>
        <Link to="/" className="btn-royal mt-8">
          Back to Home
        </Link>
      </div>
    </section>
  )
}
