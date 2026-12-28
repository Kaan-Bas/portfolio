import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Bot,
  ChartColumn,
  ChartLine,
  CodeXml,
  FileSearch,
  Layers3,
  Network,
  Search,
  ShieldCheck,
  ShoppingBag,
  Timer,
  TrainFront,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredProject, projectUrl, type ProjectSummary } from '../data/portfolio'
import { useFocus } from '../hooks/useFocus'
import siemensLogo from '../media/logos/siemens.svg'
import commuteWatchLogo from '../media/logos/commutewatch.svg'
import loodsLogo from '../media/logos/loods5.svg'

const sectionIcons: Record<string, LucideIcon> = {
  architecture: FileSearch,
  engineering: ShieldCheck,
  results: Timer,
  workflow: Search,
  agents: Bot,
  evaluation: ShieldCheck,
  planner: TrainFront,
  monitoring: Bell,
  overview: ShoppingBag,
  role: CodeXml,
  stack: Layers3,
  analytics: ChartColumn,
  recommendations: Network,
  'sales-assistant': Bot,
}

function ProjectBrand({ slug, organization }: { slug: string; organization: string }) {
  switch (slug) {
    case 'siemens':
      return <img src={siemensLogo} alt="Siemens" />
    case 'commutewatch':
      return (
        <span className="commutewatch-mark">
          <img src={commuteWatchLogo} alt="" />
          <span>
            Commute<span>Watch</span>
          </span>
        </span>
      )
    case 'loods5':
      return <img src={loodsLogo} alt="Loods 5" />
    case 'folio':
      return (
        <span className="folio-mark">
          <BookOpen aria-hidden="true" />
          folio<span>.</span>
        </span>
      )
    case 'idcp':
      return (
        <span className="idcp-mark">
          <ChartLine aria-hidden="true" />
          IDCP
        </span>
      )
    default:
      return <span>{organization}</span>
  }
}

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const { focus } = useFocus()
  const path = projectUrl(project.slug, focus)
  const isFeatured = project.slug === featuredProject.slug
  const title = project.cardTitle ?? project.title
  const action = isFeatured ? 'Bekijk de casestudy' : 'Bekijk project'

  return (
    <article className="project-card" data-project={project.slug}>
      <Link
        to={path}
        className="project-brand"
        aria-label={`${project.organization} – ${project.title}`}
      >
        <ProjectBrand slug={project.slug} organization={project.organization} />
        <ArrowUpRight aria-hidden="true" size={21} />
      </Link>
      <div className="project-card-body">
        <div className="project-summary">
          <h3>{title}</h3>
          <p className="project-role">{project.cardLabel ?? project.organization}</p>
          <p className="project-description">{project.description}</p>
        </div>
        <ul className="project-highlights" aria-label={`Onderdelen van ${project.title}`}>
          {project.cardLinks.map(({ section, title, detail }) => {
            const Icon = sectionIcons[section] ?? Workflow
            return (
              <li key={section}>
                <Link to={`${path}#${section}`}>
                  <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <strong>{title}</strong>
                    {detail}
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
        <Link
          className="project-link"
          to={path}
          aria-label={isFeatured ? undefined : `${action}: ${project.title}`}
        >
          {action} <ArrowRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
