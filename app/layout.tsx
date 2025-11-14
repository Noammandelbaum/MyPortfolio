import './globals.css'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import FloatingLogo from '@/components/FloatingLogo'

export const metadata = {
  title: 'Noam Mandelbaum | QA Automation Engineer',
  description: 'Professional portfolio of Noam Mandelbaum - QA Automation Engineer specializing in test automation, developing advanced QA tools, and ensuring software quality',
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon/favicon.ico',
    apple: '/favicon/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Noam Mandelbaum | QA Automation Engineer',
    description: 'Professional portfolio of Noam Mandelbaum - QA Automation Engineer',
    images: [{ url: '/favicon/web-app-manifest-512x512.png', width: 512, height: 512 }],
  },
  manifest: '/favicon/site.webmanifest',
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body suppressHydrationWarning>
        <GoogleAnalytics GA_MEASUREMENT_ID={GA_MEASUREMENT_ID} />
        <FloatingLogo />
        {children}
      </body>
    </html>
  )
}