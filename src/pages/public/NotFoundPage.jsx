import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span>404</span>
        <h1>Page not found</h1>
        <p>The page you requested is not part of the current GENOVA AI demonstration.</p>
        <Link className="button-primary" to="/"><ArrowLeft size={17} /> Return to home</Link>
      </div>
    </main>
  )
}
