import { getProjectById, getAllProjects } from '@/data/projects'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Footer from '@/components/Footer'

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((project) => ({
    id: project.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProjectById(id)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.shortDescription,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProjectById(id)

  if (!project) {
    notFound()
  }

  return (
    <main className="project-detail">
      {/* Header Section */}
      <section className="project-header">
        <div className="container">
          <Link href="/#projects" className="back-link">
            ← Back to Projects
          </Link>
          <div className="project-header-content">
            <span className="project-category">{project.category}</span>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-subtitle">{project.shortDescription}</p>
            <div className="project-meta">
              {project.timeline && <span className="meta-item">📅 {project.timeline}</span>}
              {project.role && <span className="meta-item">👤 {project.role}</span>}
            </div>
            {(project.github || project.demo) && (
              <div className="project-links">
                {project.github && (
                  <a href={project.github} className="btn" target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Images Section */}
      {project.images && project.images.length > 0 && (
        <section className="section project-images">
          <div className="container">
            <h2 className="section-title">Project Showcase</h2>
            <div className="images-grid">
              {project.images.map((image, index) => (
                <div key={index} className="project-image-wrapper">
                  <img
                    src={image}
                    alt={`${project.title} - Image ${index + 1}`}
                    className="project-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Overview Section */}
      <section className="section project-overview">
        <div className="container">
          <h2 className="section-title">Project Overview</h2>
          <p className="overview-text">{project.fullDescription}</p>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section project-technologies">
        <div className="container">
          <h2 className="section-title">Technologies Used</h2>
          <div className="tech-grid">
            {project.tech.map((tech) => (
              <div key={tech} className="tech-item">
                <span className="tech-name">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features & Technical Highlights Combined */}
      <section className="section project-highlights-combined">
        <div className="container">
          <div className="two-column-layout">
            {/* Key Features */}
            <div className="features-column">
              <h2 className="section-title-small">Key Features</h2>
              <ul className="features-list-compact">
                {project.features.slice(0, 5).map((feature, index) => (
                  <li key={index} className="feature-item-compact">
                    <span className="feature-icon">✓</span>
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Highlights */}
            <div className="highlights-column">
              <h2 className="section-title-small">Technical Highlights</h2>
              <ul className="features-list-compact">
                {project.keyHighlights.slice(0, 5).map((highlight, index) => (
                  <li key={index} className="feature-item-compact">
                    <span className="feature-icon">⚡</span>
                    <span className="feature-text">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Solutions Section */}
      <section className="section project-challenges">
        <div className="container">
          <h2 className="section-title">Challenges & Solutions</h2>
          <div className="challenges-grid">
            {project.challenges.slice(0, 3).map((challenge, index) => (
              <div key={index} className="challenge-card">
                <h3 className="challenge-title">
                  <span className="challenge-icon">⚡</span>
                  {challenge.problem}
                </h3>
                <p className="challenge-solution">{challenge.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section project-impact">
        <div className="container">
          <h2 className="section-title">Impact & Results</h2>
          <div className="impact-card">
            <p className="impact-text">{project.impact}</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section project-cta">
        <div className="container">
          <div className="cta-box">
            <h2>Interested in this project?</h2>
            <p>Let's discuss how I can bring similar value to your team.</p>
            <Link href="/#contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
