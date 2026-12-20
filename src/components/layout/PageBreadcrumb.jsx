import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PageBreadcrumb({ role, current }) {
  return (
    <nav className="page-breadcrumb" aria-label="Breadcrumb">
      <Link to={`/${role}`}>{role.charAt(0).toUpperCase() + role.slice(1)}</Link>
      <ChevronRight size={13} />
      <span aria-current="page">{current}</span>
    </nav>
  )
}
