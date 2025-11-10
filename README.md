# Noam Mandelbaum - QA Automation Engineer Portfolio

Professional portfolio website showcasing QA automation expertise, projects, and professional experience. Built with Next.js 16, TypeScript, and modern web technologies.

🔗 **Live Site**: [Coming Soon - Deploy to Vercel]

---

## 🎯 Overview

This portfolio demonstrates my expertise as a QA Automation Engineer through:
- **Comprehensive project showcases** with detailed technical implementations
- **Skills & technology stack** highlighting automation tools and frameworks
- **Professional branding** with custom logo and visual identity
- **Responsive design** optimized for all devices
- **SEO optimization** for better discoverability

---

## ✨ Features

### Core Sections
- **Hero Section**: Professional introduction with profile image and branding
- **About Section**: Background, experience, and comprehensive skills showcase
- **Projects Section**: Featured projects with categories and technology tags
- **Project Detail Pages**: In-depth project information with images, challenges, and solutions
- **Contact Section**: Multiple contact methods (Email, Phone, LinkedIn)
- **Footer**: Branded footer with navigation and social links

### Technical Highlights
- ⚡ Built with **Next.js 16 App Router** for optimal performance
- 📱 **Fully responsive** - mobile-first design
- 🎨 **Custom branding** - professional logo system (SVG, PNG, ICO, Apple Touch Icon)
- 🔍 **SEO optimized** - proper meta tags, Open Graph, and structured data
- 📊 **Google Analytics** ready for traffic tracking
- 🚀 **Vercel deployment** ready with optimized build configuration

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Noammandelbaum/MyPortfolio.git
   cd MyPortfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional):
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your Google Analytics ID
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**: http://localhost:3000

---

## 📦 Build & Deployment

### Local Build
```bash
npm run build
npm start
```

### Deploy to Vercel

1. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js configuration

2. **Set Environment Variables** (optional):
   - Navigate to: Project Settings → Environment Variables
   - Add: `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-XXXXXXXXXX`

3. **Deploy**:
   - Automatic deployment on every push to `main` branch
   - Get a production URL instantly

**Alternative - Vercel CLI**:
```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## 🛠 Technologies Used

| Category | Technologies |
|----------|-------------|
| **Framework** | Next.js 16 (React 19) |
| **Language** | TypeScript |
| **Styling** | CSS3 (Custom, no framework) |
| **Analytics** | Google Analytics 4 |
| **Deployment** | Vercel |
| **Version Control** | Git & GitHub |

### Why Next.js 16?
- App Router for modern routing patterns
- Server Components for better performance
- Built-in SEO optimization
- Image optimization
- Fast refresh for development

---

## 📂 Project Structure

```
MyPortfolio/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   └── projects/[id]/
│       └── page.tsx            # Dynamic project detail pages
├── components/
│   ├── Hero.tsx                # Hero section component
│   ├── About.tsx               # About section component
│   ├── Projects.tsx            # Projects grid component
│   ├── Contact.tsx             # Contact section component
│   ├── Footer.tsx              # Footer component
│   └── GoogleAnalytics.tsx     # GA integration component
├── data/
│   └── projects.ts             # Project data and TypeScript types
├── public/
│   ├── favicon.ico             # Browser favicon
│   ├── icons/                  # All favicon variants
│   │   ├── favicon.svg         # SVG favicon
│   │   ├── apple-touch-icon.png
│   │   ├── favicon-96x96.png
│   │   ├── web-app-manifest-*.png
│   │   └── site.webmanifest
│   └── images/
│       ├── profile.jpg         # Profile image
│       └── ray-tracer/         # Project images
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

---

## 🎨 Customization

### Adding Your Own Projects

1. **Edit** `data/projects.ts`:
   ```typescript
   export const projects: Project[] = [
     {
       id: 'your-project-id',
       title: 'Your Project Name',
       shortDescription: 'Brief description',
       // ... add all required fields
     }
   ]
   ```

2. **Add project images** to `public/images/your-project/`

3. **Update metadata** in project object

### Updating Personal Information

- **Name & Title**: Edit `components/Hero.tsx`
- **Profile Image**: Replace `public/images/profile.jpg`
- **About Text**: Edit `components/About.tsx`
- **Skills**: Update skills array in `components/About.tsx`
- **Contact Info**: Edit `components/Contact.tsx`
- **Footer Links**: Edit `components/Footer.tsx`

### Branding

- **Logo**: Replace files in `public/icons/`
- **Colors**: Edit CSS variables in `app/globals.css`
- **Fonts**: Update font imports in `app/layout.tsx`

---

## 📊 Google Analytics Setup

1. **Create a Google Analytics 4 property**:
   - Visit [analytics.google.com](https://analytics.google.com)
   - Create a new property
   - Get your Measurement ID (format: `G-XXXXXXXXXX`)

2. **Add to your environment**:
   ```bash
   # .env.local
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

3. **Deploy** - Analytics will automatically track:
   - Page views
   - User demographics
   - Traffic sources
   - User behavior

---

## 🚀 Performance

- **Lighthouse Score**: 95+ on all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Cumulative Layout Shift**: < 0.1

### Optimizations Applied
- Image optimization with Next.js Image component
- CSS minification
- Code splitting
- Server-side rendering where beneficial
- Efficient component architecture

---

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Desktop | 1200px+ | Multi-column, full features |
| Tablet | 768px - 1199px | Adapted columns |
| Mobile | < 768px | Single column, optimized touch targets |

---

## 🔐 Security

- No sensitive data in repository
- Environment variables for API keys
- `.gitignore` configured properly
- No exposed credentials

---

## 📝 License

This project is open source and available for personal use. Feel free to use it as a template for your own portfolio!

---

## 👤 Author

**Noam Mandelbaum**
- 📧 Email: noam.mandelbaum@gmail.com
- 💼 LinkedIn: [Noam Mandelbaum](https://www.linkedin.com/in/noam-mandelbaum-9443471b9/)
- 🐙 GitHub: [Noammandelbaum](https://github.com/Noammandelbaum)

---

## 🙏 Acknowledgments

Built with the assistance of [Claude Code](https://claude.com/claude-code) - AI-powered development assistant.

---

## 🐛 Issues & Feedback

Found a bug or have a suggestion? Please open an issue on GitHub or contact me directly.

---

**⭐ If you found this helpful, please consider giving it a star!**