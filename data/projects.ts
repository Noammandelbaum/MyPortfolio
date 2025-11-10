export interface Project {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  category: string
  tech: string[]
  features: string[]
  challenges: Challenge[]
  keyHighlights: string[]
  impact: string
  github?: string
  demo?: string
  images?: string[]
  timeline?: string
  role?: string
}

export interface Challenge {
  problem: string
  solution: string
}

export const projects: Project[] = [
  {
    id: 'mikveh-management',
    title: 'Mikveh Management System',
    shortDescription: 'Full-stack web application for managing mikveh operations with mobile registration and automated reporting',
    fullDescription: 'A modern, production-ready management system designed to streamline mikveh operations. The system features a mobile-first registration interface, comprehensive admin dashboard, and automated monthly reporting. Built with a focus on security, user experience, and data integrity.',
    category: 'Full-Stack Development',
    timeline: '2024',
    role: 'Full-Stack Developer',
    tech: [
      'Node.js',
      'Express',
      'MongoDB',
      'React',
      'Vite',
      'TailwindCSS',
      'JWT',
      'bcrypt',
      'ExcelJS',
      'Nodemailer',
      'React Query',
      'Mongoose'
    ],
    features: [
      'Mobile-optimized registration interface with QR code support',
      'Intelligent family search with auto-complete (3+ character minimum)',
      'Quick check-in system for adults and children',
      'Secure admin authentication with JWT tokens',
      'Real-time dashboard displaying today\'s entries',
      'Automated monthly Excel report generation with billing summaries',
      'Rate limiting and spam protection',
      'Comprehensive audit logging for all operations',
      'Email notifications and reporting system',
      'Responsive design supporting mobile, tablet, and desktop devices'
    ],
    challenges: [
      {
        problem: 'Data Integrity & Validation',
        solution: 'Implemented comprehensive validation on both client and server side. Used Mongoose schemas with strict validation rules, custom validators for Hebrew text input, and transaction support for critical operations to ensure data consistency.'
      },
      {
        problem: 'Security Concerns',
        solution: 'Applied multiple security layers including: bcrypt for password hashing, JWT for stateless authentication, Helmet.js for HTTP headers security, express-rate-limit for DDoS protection, CORS configuration, and input sanitization to prevent injection attacks.'
      },
      {
        problem: 'Performance Optimization',
        solution: 'Implemented React Query for efficient data caching and synchronization, MongoDB indexing on frequently queried fields (family names, dates), and optimized database queries using aggregation pipelines for report generation.'
      },
      {
        problem: 'Excel Report Generation',
        solution: 'Utilized ExcelJS library to generate formatted Excel files with multiple sheets, custom styling, formulas for automatic calculations, and Hebrew text support. Implemented streaming for large datasets to prevent memory overflow.'
      }
    ],
    keyHighlights: [
      'Monorepo architecture with npm workspaces for better code organization',
      'RESTful API design following best practices',
      'Environment-based configuration for development and production',
      'Automated admin setup script for initial deployment',
      'MongoDB Atlas integration for cloud database management',
      'Comprehensive error handling with user-friendly Hebrew messages',
      'Clean code architecture with separation of concerns',
      'Production-ready with Docker support'
    ],
    impact: 'Streamlined daily operations for mikveh management, reducing check-in time by 60% and eliminating manual report compilation. The automated Excel reporting saves approximately 4 hours per month of administrative work.',
    github: 'https://github.com/Noammandelbaum/mikveh-management',
  },
  {
    id: 'ray-tracer-engine',
    title: '3D Ray Tracer Engine',
    shortDescription: 'Advanced Java-based ray tracing engine with realistic lighting, reflections, and anti-aliasing capabilities',
    fullDescription: 'A sophisticated 3D rendering engine built from scratch in Java as part of an Introduction to Software Engineering course. The project demonstrates advanced computer graphics concepts including ray-object intersection, lighting models, reflection/refraction, and anti-aliasing techniques. The engine successfully renders complex 3D scenes with photorealistic quality.',
    category: 'Computer Graphics',
    timeline: '2024',
    role: 'Software Developer',
    tech: [
      'Java',
      'Object-Oriented Programming',
      'JUnit',
      'Design Patterns',
      'Linear Algebra',
      'Computational Geometry',
      'Image Processing'
    ],
    features: [
      'Multiple 3D geometry support (Sphere, Plane, Triangle, Polygon, Cylinder, Tube)',
      'Advanced lighting models: Ambient, Directional, Point, and Spot lights',
      'Phong reflection model with diffuse and specular components',
      'Recursive ray tracing for reflections and refractions',
      'Super-sampling anti-aliasing with configurable sample patterns',
      'Material properties (shininess, reflectivity, transparency)',
      'Scene composition with multiple geometries and light sources',
      'Camera positioning and view plane configuration',
      'Image export to PNG format',
      'Comprehensive unit testing with JUnit'
    ],
    challenges: [
      {
        problem: 'Ray-Geometry Intersection Accuracy',
        solution: 'Implemented precise mathematical algorithms for ray-geometry intersection tests. Used epsilon comparisons for floating-point arithmetic to handle edge cases. Developed robust intersection logic for each geometry type with thorough unit testing to ensure accuracy.'
      },
      {
        problem: 'Performance Optimization for Complex Scenes',
        solution: 'Applied optimization techniques including bounding volume hierarchies, early ray termination when contribution becomes negligible, and efficient data structures. Reduced render time for complex scenes by approximately 40% through algorithmic improvements.'
      },
      {
        problem: 'Anti-Aliasing Quality vs Performance',
        solution: 'Designed a flexible super-sampling system with configurable sampling patterns (regular grid, random, jittered). Implemented adaptive sampling that increases samples only at high-contrast edges, balancing quality and performance. Achieved smooth edges while maintaining reasonable render times.'
      },
      {
        problem: 'Lighting Realism',
        solution: 'Implemented the Phong reflection model with proper normalization of vectors, attenuation for point lights, and shadow ray casting for realistic shadows. Added support for transparent materials with proper light transmission calculations using Snell\'s law principles.'
      }
    ],
    keyHighlights: [
      'Object-oriented design with clear separation of concerns (Geometries, Lighting, Renderer, Scene)',
      'Fluent interface pattern for intuitive scene construction',
      'Recursive ray tracing with configurable recursion depth',
      'Successfully rendered 28 complex scenes including realistic piano, coffee cup, house, and sunflower',
      'Comprehensive JavaDoc documentation for all classes and methods',
      'Builder pattern implementation for camera configuration',
      'Extensive unit testing covering edge cases and mathematical accuracy',
      'Clean code principles with meaningful variable names and modular design'
    ],
    impact: 'Successfully demonstrated mastery of advanced computer graphics concepts, object-oriented programming, and software engineering principles. The project received recognition for code quality and realistic rendering results. Generated portfolio of 28 high-quality rendered images showcasing various lighting and geometry combinations.',
    github: 'https://github.com/Noammandelbaum/Advanced-3D-Graphics-Rendering-Engine',
    images: [
      '/images/ray-tracer/house.png',
      '/images/ray-tracer/piano.png',
      '/images/ray-tracer/antialiasing-comparison.png'
    ]
  }
]

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id)
}

export function getAllProjects(): Project[] {
  return projects
}
