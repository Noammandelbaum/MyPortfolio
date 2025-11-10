import './globals.css'
import GoogleAnalytics from '@/components/GoogleAnalytics'

export const metadata = {
  title: 'Noam Mandelbaum | QA Automation Engineer',
  description: 'Professional portfolio of Noam Mandelbaum - QA Automation Engineer specializing in test automation, developing advanced QA tools, and ensuring software quality',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icons/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Noam Mandelbaum | QA Automation Engineer',
    description: 'Professional portfolio of Noam Mandelbaum - QA Automation Engineer',
    images: [{ url: '/icons/web-app-manifest-512x512.png', width: 512, height: 512 }],
  },
  manifest: '/icons/site.webmanifest',
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics GA_MEASUREMENT_ID={GA_MEASUREMENT_ID} />
        {children}
      </body>
    </html>
  )
}