import Link from 'next/link'
import Image from 'next/image'
import { getAllProjects } from '@/data/projects'

export default function Projects() {
  const projects = getAllProjects()

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className={`project-card project-${project.id}`}>
              {project.images && project.images.length > 0 && (
                <div className="project-card-image">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    loading="lazy"
                  />
                </div>
              )}
              <div className="project-card-content">
                <span className="project-card-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.shortDescription}</p>
                <div className="project-tech">
                  {project.tech.slice(0, 4).map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="tech-tag tech-tag-more">+{project.tech.length - 4} more</span>
                  )}
                </div>
                <div className="project-links">
                  <Link href={`/projects/${project.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                  {project.github && (
                    <a href={project.github} className="btn" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}