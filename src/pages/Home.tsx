import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  GraduationCap,
  Linkedin,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  about,
  education,
  experience,
  featuredProject,
  focusUrl,
  pillars,
  profile,
  skillGroups,
  projects,
  projectUrl,
  type FocusArea,
} from '../data/portfolio'
import { FocusFilters } from '../components/FocusNavigation'
import { ProjectCard } from '../components/ProjectCards'
import { Contact } from '../components/Layout'
import { ExternalLink } from '../components/ui'
import { useFocus } from '../hooks/useFocus'
import workspace from '../media/workspace.webp'

const areaIcons: Record<FocusArea, typeof Sparkles> = {
  ai: Sparkles,
  software: Braces,
}

function Introduction() {
  const { focus, selectedArea } = useFocus()
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability">{profile.availability}</p>
        <h1 id="hero-title">
          Vertalen van technologie <span className="accent">naar impact.</span>
        </h1>
        <p className="hero-introduction">{selectedArea?.introduction ?? profile.introduction}</p>
        <div className="hero-actions">
          <Link className="button button-primary" to={focusUrl(focus)}>
            Bekijk mijn projecten
            <ArrowDown size={18} aria-hidden="true" />
          </Link>
          <ExternalLink className="text-link" href={profile.linkedin}>
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </ExternalLink>
        </div>
      </div>
      <img
        className="hero-image"
        src={workspace}
        width="1254"
        height="1254"
        fetchPriority="high"
        alt="Laptop bij een raam met uitzicht op een Amsterdamse gracht"
      />
    </section>
  )
}

const previewSlugs = ['folio', 'loods5']
const homeProjects = [
  ...previewSlugs.flatMap((slug) => projects.filter((project) => project.slug === slug)),
  ...projects.filter((project) => !previewSlugs.includes(project.slug)),
]

function Work() {
  const { focus, selectedArea } = useFocus()
  const [expanded, setExpanded] = useState(false)
  const canExpand = focus === 'all' && homeProjects.length > previewSlugs.length
  const visibleProjects = homeProjects.filter((project) =>
    focus === 'all'
      ? expanded || previewSlugs.includes(project.slug)
      : project.focusAreas.includes(focus),
  )

  return (
    <section
      className="container home-section"
      id="work"
      tabIndex={-1}
      aria-labelledby="work-title"
    >
      <div className="section-heading">
        <h2 id="work-title">Projecten</h2>
        <FocusFilters focus={focus} />
      </div>
      <p className="sr-only" role="status">
        {selectedArea ? `Nu zichtbaar: ${selectedArea.title}` : 'Alle vakgebieden'}
      </p>
      <div className="selected-projects" id="project-list">
        {focus !== 'software' && <ProjectCard project={featuredProject} />}
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      {canExpand && (
        <button
          className="button projects-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls="project-list"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Toon minder projecten' : 'Bekijk alle projecten'}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
    </section>
  )
}

function About() {
  return (
    <section
      className="about-section home-section"
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
    >
      <div className="container about-grid">
        <div className="about-copy">
          <h2 id="about-title">Over mij</h2>
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="expertise">
          {pillars.map((pillar) => {
            const Icon = areaIcons[pillar.id]
            return (
              <article data-area={pillar.id} key={pillar.id}>
                <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <Link className="text-link" to={focusUrl(pillar.id)}>
                    {pillar.linkLabel}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const { focus } = useFocus()
  return (
    <section
      className="container home-section experience-section"
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title">Ervaring &amp; opleiding</h2>
      <div className="background-grid">
        <div className="timeline">
          {experience.map((item) => (
            <article key={item.company}>
              <span>{item.date}</span>
              <div>
                <h3>
                  <Link to={projectUrl(item.project, focus)}>
                    {item.company}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </Link>
                </h3>
                <p className="role">
                  {item.role} · {item.type}
                </p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <article className="education">
          <GraduationCap size={32} strokeWidth={1.6} aria-hidden="true" />
          <h3>{education.institution}</h3>
          <p>{education.degree}</p>
          <span>{education.period} · Afgestudeerd</span>
          <h4>Minor</h4>
          <p>{education.minor}</p>
          <span>{education.minorPeriod}</span>
        </article>
      </div>
    </section>
  )
}

function Skills() {
  const { focus } = useFocus()
  return (
    <section
      className="container home-section skills-section"
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <h2 id="skills-title">Vaardigheden</h2>
        <FocusFilters focus={focus} section="skills" />
      </div>
      <div className="skill-groups">
        {skillGroups
          .filter((group) => focus === 'all' || group.area === focus)
          .map(({ area, title, description, skills, tools }) => {
            const Icon = areaIcons[area]
            return (
              <article className="skill-group" data-area={area} key={area}>
                <div>
                  <h3>
                    <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                    {title}
                  </h3>
                  <p>{description}</p>
                  <ul className="skill-list">
                    {skills.map((skill) => (
                      <li key={skill}>
                        <Check size={17} aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className="skill-tools" aria-label={`Technologieën voor ${title}`}>
                  {tools.map(({ name, icon }) => (
                    <li key={name}>
                      <img
                        src={`/skills/${icon}.svg`}
                        alt=""
                        width="34"
                        height="34"
                        loading="lazy"
                      />
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <Introduction />
      <Work />
      <Skills />
      <About />
      <Experience />
      <Contact />
    </main>
  )
}
