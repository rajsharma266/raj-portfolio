import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProjectVisual from './ProjectVisual'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/work/${project.slug}`} aria-label={`View ${project.title}`}>
        <div
          className="project-art"
          style={{
            '--project-accent': project.accent,
            '--project-index': project.number,
          }}
        >
          <span className="project-number">{project.number}</span>
          <ProjectVisual project={project} />
        </div>

        <div className="project-meta">
          <div>
            <span>{project.category}</span>
            <h3>{project.title}</h3>
          </div>
          <span className="project-arrow">
            <ArrowUpRight size={20} />
          </span>
        </div>
        <p>{project.summary}</p>
        <div className="project-tech" aria-label="Technology stack">
          {project.tech.slice(0, 4).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </Link>
    </motion.article>
  )
}
