import { ArrowLeft, ArrowUpRight, Code2, Globe } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectVisual from './ProjectVisual'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <section className="project-detail missing-project">
        <h1>Concept not found</h1>
        <Link to="/#work">Return to selected work</Link>
      </section>
    )
  }

  return (
    <section className="project-detail">
      <Link className="back-link" to="/#work">
        <ArrowLeft size={17} /> All concepts
      </Link>

      <div className="detail-heading">
        <span>{project.number} / {project.category}</span>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </div>

      <div
        className="detail-visual"
        style={{ '--project-accent': project.accent }}
      >
        <span>{project.number}</span>
        <ProjectVisual project={project} detail />
      </div>

      <div className="detail-copy">
        <span>Technology</span>
        <div className="detail-tech">
          {project.tech.map((item) => <span key={item}>{item}</span>)}
        </div>
        {project.features.length > 0 && (
          <>
            <span>Key features</span>
            <ul className="feature-list">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </>
        )}
        <span>Project links</span>
        <div className="detail-links">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">
              <Code2 size={18} /> GitHub <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="link-placeholder">GitHub URL not provided</span>
          )}
          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer">
              <Globe size={18} /> Live project <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="link-placeholder">Live URL not provided</span>
          )}
        </div>
        <Link to="/#contact" className="detail-contact">
          Discuss a related project <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  )
}
