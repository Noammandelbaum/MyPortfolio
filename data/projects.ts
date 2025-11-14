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
    fullDescription: `**The Problem**

For years, I watched my father manage our community's mikveh. Every month, on a Friday – when **time is most precious** – he'd sit for an hour manually compiling Excel reports from handwritten logs to send to the religious council.

It was tedious, time-consuming, and **completely unnecessary**.

[IMAGE:before]

**The Moment**

After learning full-stack development, I had that **lightbulb moment**: "This is so simple to solve – I can't just leave things as they are."

This became my **first real full-stack project**, and the beginning of understanding what it means to build something **people actually use**.

**The Journey**

The technical challenges were real – it was my first time building a production system. But the harder challenge was different: How do I make something so **reliable** that my father will **trust** it? How do I ensure people will **actually use** it?

[IMAGE:solution]

> I learned that building software isn't just about code that works – it's about **code that people can depend on**.`,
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
      '**Mobile-optimized** registration interface with **QR code** support',
      '**Intelligent family search** with auto-complete (3+ character minimum)',
      '**Quick check-in system** for adults and children',
      '**Secure admin authentication** with JWT tokens',
      '**Real-time dashboard** displaying today\'s entries',
      '**Automated monthly Excel report** generation with billing summaries',
      '**Rate limiting** and **spam protection**',
      '**Comprehensive audit logging** for all operations',
      '**Email notifications** and reporting system',
      '**Responsive design** supporting mobile, tablet, and desktop devices'
    ],
    challenges: [
      {
        problem: 'Data Integrity & Validation',
        solution: 'Implemented **comprehensive validation** on both **client and server side**. Used **Mongoose schemas** with strict validation rules, **custom validators for Hebrew text**, and **transaction support** for critical operations to ensure data consistency.'
      },
      {
        problem: 'Security Concerns',
        solution: 'Applied **multiple security layers** including: **bcrypt** for password hashing, **JWT** for stateless authentication, **Helmet.js** for HTTP headers security, **express-rate-limit** for DDoS protection, **CORS configuration**, and **input sanitization** to prevent injection attacks.'
      },
      {
        problem: 'Performance Optimization',
        solution: 'Implemented **React Query** for efficient **data caching and synchronization**, **MongoDB indexing** on frequently queried fields (family names, dates), and optimized database queries using **aggregation pipelines** for report generation.'
      },
      {
        problem: 'Excel Report Generation',
        solution: 'Utilized **ExcelJS library** to generate formatted Excel files with **multiple sheets**, **custom styling**, **formulas for automatic calculations**, and **Hebrew text support**. Implemented **streaming** for large datasets to prevent memory overflow.'
      }
    ],
    keyHighlights: [
      '**Monorepo architecture** with npm workspaces for better code organization',
      '**RESTful API design** following best practices',
      '**Environment-based configuration** for development and production',
      '**Automated admin setup script** for initial deployment',
      '**MongoDB Atlas integration** for cloud database management',
      '**Comprehensive error handling** with user-friendly Hebrew messages',
      '**Clean code architecture** with separation of concerns',
      '**Production-ready** with Docker support'
    ],
    impact: `**For my father:**
That hour every month? **Gone**. He can spend Friday preparing for Shabbat instead of wrestling with spreadsheets.

**For the community:**
The data revealed patterns we **never saw before** – when people actually use the mikveh, when it's quiet, when they need special access. This led to **adjusting opening hours** to better serve the community.

[IMAGE:after]

**For me:**
I learned that the best technology doesn't just solve problems – it **gives people time back for what matters**.`,
    github: 'https://github.com/Noammandelbaum/mikveh-management',
    images: [
      '/images/mikveh-management/The Solution - UXMobile.png',
      '/images/mikveh-management/The Before.png',
      '/images/mikveh-management/The Impact  The After.png'
    ],
  },
  {
    id: 'ray-tracer-engine',
    title: '3D Ray Tracer Engine',
    shortDescription: 'Building reliability with testing discipline – a Java ray tracing engine that taught me QA principles through photorealistic rendering',
    fullDescription: `**The Question**

"How do you debug a broken reflection?"

You can't just \`console.log()\` a ray bouncing through a 3D scene. You can't step through what the **eye sees**. When the mirror looks wrong, when shadows don't fall right, when colors bleed where they shouldn't – **the visual output is your only truth**.

This is where I learned what **Empathy-Driven QA** really means.

**The Challenge**

This wasn't just "build a rendering engine." This was a progressive journey through **Software Engineering principles**, where each phase added complexity:

Phase 1: Basic primitives (Point, Vector, Ray)
Phase 2: TDD with JUnit – testing before seeing
Phase 3: Ray-geometry intersections
Phase 4: Camera with Builder pattern
Phase 5: Lights and rendering pipeline
Phase 6: Phong lighting model
Phase 7: Shadows, reflections, transparency
Phase 8: **Anti-aliasing** – the breakthrough

With each phase, the question became harder: **How do you know it's right before you see it?**

[IMAGE:base]

> This is **Empathy-Driven QA mindset in action**: build reliability from first principles, one verifiable step at a time.

**The Turning Point**

Then came **anti-aliasing**. Look at these edges:

[IMAGE:antialiasing]

The jagged edges on the left aren't just "ugly" – they're **friction**. They break the illusion. They remind the viewer they're looking at pixels, not reality.

But solving it meant asking: **What's the cost?**

- No anti-aliasing: 5.8 seconds
- 81 samples per pixel: 232 seconds (40× slower)
- 324 samples: 928 seconds (160× slower)

This is the **exact tradeoff** you face in CI/CD pipelines: **How much testing is enough?** Fast feedback vs. thorough coverage. Developer experience vs. production confidence.

I implemented **three sampling strategies** (regular grid, random, jittered) and measured everything. The jittered pattern became the default – **best visual quality for the performance cost**.

**The Architecture**

I didn't just write code that works. I wrote code I could **trust in 6 months**:

- **7 Design Patterns** (Builder, Strategy, Composite, Template Method, Null Object, Factory Method, Flyweight)
- **100+ JUnit tests** with TDD methodology
- **Immutable primitives** for thread safety and easier testing
- **Defensive programming** with validation on every public method
- **Builder pattern** for developer empathy and robust validation
- **Performance profiling** built into the test suite

Every architectural decision asked: **"Will the next developer understand this? Will tests catch regressions?"**

[IMAGE:piano]

**The Connection to QA**

This project taught me the philosophy I bring to QA Automation:

1. **You can't test quality in** – you build it in from the start
2. **Measure everything** – performance data informs decisions
3. **Fail fast, fail clearly** – defensive programming guides users to correct usage
4. **Empathy for the end user** – anti-aliasing is about viewer comfort, not just "pretty pictures"
5. **The best code isn't the cleverest – it's the code you can trust in 6 months**

When I write test automation, I apply these same principles: immutable test data, clear failure messages, performance benchmarks, and architecture that makes adding tests **easy** for the next person.`,
    category: 'Software Engineering & QA Principles',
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
      '**Multiple 3D geometries**: Sphere, Plane, Triangle, Polygon, Cylinder, Tube with precise intersection algorithms',
      '**Advanced lighting models**: Ambient, Directional, Point, and Spot lights with realistic attenuation',
      '**Phong reflection model** with diffuse and specular components for photorealistic materials',
      '**Recursive ray tracing** for reflections and refractions up to 10 levels deep',
      '**Super-sampling anti-aliasing** with three configurable patterns (Grid, Random, Jittered)',
      '**Material properties system**: Shininess, reflectivity, transparency with proper light physics',
      '**Flexible scene composition** supporting complex arrangements of geometries and light sources',
      '**Builder pattern camera** with fluent API for intuitive configuration',
      '**PNG export pipeline** for high-quality image output',
      '**100+ JUnit tests** with TDD methodology and comprehensive edge case coverage'
    ],
    challenges: [
      {
        problem: 'Testing Without Visual Feedback',
        solution: 'Built **comprehensive JUnit test suite** that validates ray-geometry intersections, light calculations, and color mixing **before rendering**. Used **equivalence partitioning** and **boundary value analysis** to catch edge cases. Created **reference point calculations** that could be verified mathematically, enabling true **Test-Driven Development** for graphics code.'
      },
      {
        problem: 'Anti-Aliasing Quality vs Performance Tradeoff',
        solution: 'Designed **three sampling strategies** (Grid, Random, Jittered) and **measured everything**. Built **performance profiling** into the test suite to track render times. The data showed **Jittered sampling** provided the best visual quality per performance cost, becoming the default. This mirrors **CI/CD optimization**: measure, compare, choose based on data.'
      },
      {
        problem: 'Debugging Invisible Errors',
        solution: 'When you can\'t \`console.log()\` a broken reflection, you need **defensive programming**. Implemented **input validation on every public method**, **immutable primitives** to prevent side effects, and **meaningful error messages** that guide developers to the source. Result: **bugs caught at compile-time or in unit tests**, not in rendered images.'
      },
      {
        problem: 'Maintaining Code as Complexity Grew',
        solution: 'Applied **7 design patterns** and **SOLID principles** from day one. The **Builder pattern** made camera setup intuitive. **Strategy pattern** for sampling allowed easy switching. **Composite pattern** for geometries simplified scene construction. Each pattern asked: **"Will this be testable? Will the next developer understand it?"**'
      }
    ],
    keyHighlights: [
      '**Test-Driven Development** with 100+ JUnit tests using equivalence partitioning and boundary value analysis',
      '**7 Design Patterns** applied (Builder, Strategy, Composite, Template Method, Null Object, Factory Method, Flyweight)',
      '**Immutable primitives** (Point, Vector, Ray, Color) for thread safety and easier testing',
      '**Performance benchmarking** built into test suite with 40× and 160× measurements for anti-aliasing',
      '**Defensive programming** with input validation on every public method and meaningful error messages',
      '**Fluent Builder API** for camera configuration – developer empathy in action',
      '**Three anti-aliasing strategies** with data-driven default selection (Jittered won)',
      '**28 rendered scenes** demonstrating progression from primitives to photorealistic piano and house',
      '**Clean code architecture** with separation of concerns and comprehensive JavaDoc documentation'
    ],
    impact: `**For the project:**
28 photorealistic rendered scenes, from basic spheres to complex pianos with **realistic lighting, shadows, reflections, and smooth anti-aliased edges**.

**For my engineering practice:**
This project crystallized the principles I bring to **QA Automation**:
- **Build quality in** through architecture (7 design patterns)
- **Test before you see** with TDD (100+ unit tests)
- **Measure performance** to make informed tradeoffs
- **Write code for humans** with defensive programming and clear errors
- **Empathy-driven decisions** balancing quality, performance, and developer experience

**For my QA mindset:**
> "The best code isn't the cleverest – it's the code you can trust in 6 months."

When shadows fell correctly **without debugging**, when anti-aliasing worked **on the first render**, when tests caught regressions **before I saw them** – that's when I understood: **reliability isn't tested in, it's built in from day one**.`,
    github: 'https://github.com/Noammandelbaum/Advanced-3D-Graphics-Rendering-Engine',
    images: [
      '/images/ray-tracer/piano-final.png',
      '/images/ray-tracer/antialiasing-comparison.png',
      '/images/ray-tracer/base-render.png',
      '/images/ray-tracer/house.png'
    ]
  }
]

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id)
}

export function getAllProjects(): Project[] {
  return projects
}
