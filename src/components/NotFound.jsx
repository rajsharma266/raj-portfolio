import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <span>404 / Route not found</span>
      <h1 id="not-found-title">Lost in the interface.</h1>
      <p>The page you requested does not exist, but the rest of the portfolio is still within reach.</p>
      <Link to="/">
        <ArrowLeft size={18} /> Return home
      </Link>
    </section>
  )
}
