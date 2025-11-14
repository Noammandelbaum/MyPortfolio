'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function FloatingLogo() {
  const [isVisible, setIsVisible] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      // Show logo after scrolling 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleClick = (e: React.MouseEvent) => {
    if (isHomePage) {
      e.preventDefault()
      scrollToTop()
    }
  }

  return (
    <Link
      href="/"
      className={`floating-logo ${isVisible ? 'visible' : ''}`}
      onClick={handleClick}
      aria-label="Back to home"
    >
      <img src="/favicon/favicon.svg" alt="Logo" className="floating-logo-image" />
    </Link>
  )
}
