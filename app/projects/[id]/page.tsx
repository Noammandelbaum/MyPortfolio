import { getProjectById, getAllProjects } from '@/data/projects'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Footer from '@/components/Footer'

// Tech icon mapping - maps technology names to Devicon classes
const techIconMapping: { [key: string]: string } = {
  'TypeScript/JS': 'devicon-typescript-plain colored',
  'Node.js': 'devicon-nodejs-plain colored',
  'Express': 'devicon-express-original',
  'MongoDB': 'devicon-mongodb-plain colored',
  'React': 'devicon-react-original colored',
  'Vite': 'devicon-vitejs-plain colored',
  'TailwindCSS': 'devicon-tailwindcss-plain colored',
  'JWT': 'devicon-json-plain colored',
  'bcrypt': 'devicon-nodejs-plain colored',
  'ExcelJS': 'devicon-javascript-plain colored',
  'Nodemailer': 'devicon-nodejs-plain colored',
  'React Query': 'devicon-react-original colored',
  'Mongoose': 'devicon-mongodb-plain colored',
  'Java': 'devicon-java-plain colored',
  'Object-Oriented Programming': 'devicon-java-plain colored',
  'JUnit': 'devicon-java-plain colored',
  'Design Patterns': 'devicon-java-plain colored',
  'Linear Algebra': 'devicon-python-plain colored',
  'Computational Geometry': 'devicon-python-plain colored',
  'Image Processing': 'devicon-python-plain colored',
  'JavaScript/TypeScript': 'devicon-typescript-plain colored',
  'TypeScript': 'devicon-typescript-plain colored',
  'JavaScript': 'devicon-javascript-plain colored',
  'Playwright': 'devicon-playwright-plain colored',
  'Cypress': 'devicon-cypressio-plain colored',
  'Docker': 'devicon-docker-plain colored',
  'GitHub Actions': 'devicon-githubactions-plain colored',
  'Git': 'devicon-git-plain colored',
  'API Testing': 'devicon-postman-plain colored',
}

// Helper function to get tech icon class
function getTechIcon(techName: string): string {
  return techIconMapping[techName] || 'devicon-devicon-plain colored'
}

// Helper function to format bold text inline
function formatBoldText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

// Image mapping for embedded images
const imageMapping: { [key: string]: { src: string; alt: string; caption: string } } = {
  // Mikveh Management images
  'before': {
    src: '/images/mikveh-management/The Before.png',
    alt: 'The manual process before automation',
    caption: 'The manual process: Hours of work compiling handwritten logs into Excel reports'
  },
  'solution': {
    src: '/images/mikveh-management/The Solution - UXMobile.png',
    alt: 'Mobile-first solution interface',
    caption: 'The solution: Simple, mobile-optimized interface for quick check-ins'
  },
  'after': {
    src: '/images/mikveh-management/The Impact  The After.png',
    alt: 'The impact - automated and efficient',
    caption: 'The impact: Automated reports and time saved for what matters'
  },
  // Ray Tracer images
  'base': {
    src: '/images/ray-tracer/base-render.png',
    alt: 'Early ray tracing render with basic primitives',
    caption: 'Week 2: First successful render with ray-geometry intersections working'
  },
  'antialiasing': {
    src: '/images/ray-tracer/antialiasing-comparison.png',
    alt: 'Anti-aliasing comparison showing three levels',
    caption: 'The breakthrough: No AA (left) vs 81 samples (center) vs 324 samples (right)'
  },
  'piano': {
    src: '/images/ray-tracer/piano-final.png',
    alt: 'Photorealistic piano render with complex lighting',
    caption: 'The result: Photorealistic piano with realistic lighting, shadows, and reflections'
  }
}

// Helper function to format markdown-style text
function formatStoryText(text: string) {
  // Split by paragraphs
  const paragraphs = text.split('\n\n').filter(p => p.trim())

  return paragraphs.map((para, index) => {
    // Check if it's an image marker [IMAGE:xxx]
    const imageMatch = para.trim().match(/^\[IMAGE:(\w+)\]$/)
    if (imageMatch) {
      const imageKey = imageMatch[1]
      const imageData = imageMapping[imageKey]
      if (imageData) {
        return (
          <figure key={index} className="story-image">
            <img
              src={imageData.src}
              alt={imageData.alt}
              className="story-image-img"
            />
            <figcaption className="story-image-caption">{imageData.caption}</figcaption>
          </figure>
        )
      }
    }

    // Check if it's a pull quote (starts with >)
    if (para.trim().startsWith('>')) {
      const quoteText = para.trim().substring(1).trim()
      // Convert **text** to <strong>text</strong> in quote
      const parts = quoteText.split(/(\*\*.*?\*\*)/)
      const formatted = parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>
        }
        return part
      })
      return (
        <blockquote key={index} className="pull-quote">
          {formatted}
        </blockquote>
      )
    }

    // Check if it's a heading (starts with **)
    if (para.trim().startsWith('**') && para.includes('**')) {
      const headingMatch = para.match(/\*\*(.*?)\*\*/)
      if (headingMatch) {
        const heading = headingMatch[1]
        const rest = para.replace(/\*\*.*?\*\*/, '').trim()

        // Process the rest for bold text
        const restParts = rest.split(/(\*\*.*?\*\*)/)
        const formattedRest = restParts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i}>{part.slice(2, -2)}</strong>
          }
          return part
        })

        return (
          <div key={index} className="story-section">
            <h3 className="story-heading">{heading}</h3>
            {rest && <p className="story-text">{formattedRest}</p>}
          </div>
        )
      }
    }

    // Regular paragraph - convert **text** to <strong>text</strong>
    const parts = para.split(/(\*\*.*?\*\*)/)
    const formatted = parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>
      }
      return part
    })

    return <p key={index} className="story-text">{formatted}</p>
  })
}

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
          <div className="project-header-wrapper">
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
            <div className="project-header-logo">
              <img src="/favicon/web-app-manifest-512x512.png" alt="Logo" className="header-logo-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section project-overview">
        <div className="container">
          <h2 className="section-title">The Story</h2>
          <div className="overview-text">
            {formatStoryText(project.fullDescription)}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section project-technologies">
        <div className="container">
          <h2 className="section-title">Technologies Used</h2>
          <div className="tech-grid">
            {project.tech.map((tech) => (
              <div key={tech} className="tech-item">
                <i className={getTechIcon(tech)}></i>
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
                    <span className="feature-text">{formatBoldText(feature)}</span>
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
                    <span className="feature-text">{formatBoldText(highlight)}</span>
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
                <p className="challenge-solution">{formatBoldText(challenge.solution)}</p>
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
            <div className="impact-text">
              {formatStoryText(project.impact)}
            </div>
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
