'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/dedicate', label: 'Send Dedication' },
    { href: '/wall', label: 'Wall of Love' },
    { href: '/dj', label: 'DJ Booth' },
    { href: '/analytics', label: 'Analytics' },
  ]

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        💌 UBian <span className={styles.red}>Hearts</span> on Air
        <span className={styles.liveBadge}>LIVE</span>
      </Link>

      <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {links.map(l => (
          <Link key={l.href} href={l.href}
            className={`${styles.link} ${pathname === l.href ? styles.active : ''}`}
            onClick={() => setMenuOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>

      <Link href="/dedicate" className={styles.navBtn}>Sign In with UB</Link>

      <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  )
}
