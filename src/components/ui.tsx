import type { ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { focusUrl } from '../data/portfolio'
import { useFocus } from '../hooks/useFocus'

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologieën en aandachtsgebieden">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  if (!href)
    return (
      <span className={`link-placeholder ${className}`} aria-disabled="true">
        {children}
        <span className="placeholder-note">Link volgt</span>
      </span>
    )
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
      <span className="sr-only"> (opent in een nieuw tabblad)</span>
    </a>
  )
}

export function BackToWork() {
  const { focus } = useFocus()
  return (
    <Link className="back-link" to={focusUrl(focus)}>
      <ArrowLeft size={17} aria-hidden="true" /> Terug naar projecten
    </Link>
  )
}
