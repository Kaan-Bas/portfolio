import { Link } from 'react-router-dom'
import { focusAreas, focusUrl, type FocusFilter } from '../data/portfolio'

export function FocusFilters({ focus }: { focus: FocusFilter }) {
  const options = [{ id: 'all', title: 'Alles' }, ...focusAreas] as const
  return (
    <nav className="focus-filters" aria-label="Filter projecten op vakgebied">
      {options.map((option) => (
        <Link
          key={option.id}
          to={focusUrl(option.id)}
          aria-current={focus === option.id ? 'true' : undefined}
        >
          {option.title}
        </Link>
      ))}
    </nav>
  )
}
