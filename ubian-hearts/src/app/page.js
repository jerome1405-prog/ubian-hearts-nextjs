'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './page.module.css'

const HEARTS = ['💖','💗','💝','💕','❤️','🌹','💌']

export default function HomePage() {
  const [hearts, setHearts] = useState([])
  const [stats, setStats] = useState({ deds: 1247, djs: 38, live: 3, depts: 9 })

  useEffect(() => {
    const items = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
      left: Math.random() * 100,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 8,
      size: 0.8 + Math.random() * 1.4,
    }))
    setHearts(items)

    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        deds: Math.random() > 0.7 ? prev.deds + 1 : prev.deds,
        live: Math.max(1, prev.live + (Math.random() > 0.85 ? (Math.random() > 0.5 ? 1 : -1) : 0)),
      }))
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className={styles.hero}>
      {/* Floating hearts */}
      <div className={styles.heartsBg}>
        {hearts.map(h => (
          <span key={h.id} className={styles.heartFloat} style={{
            left: `${h.left}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            fontSize: `${h.size}rem`,
          }}>{h.emoji}</span>
        ))}
      </div>

      <div className={styles.eyebrow}>
        <span className={styles.eyebrowLine} />
        University of Batangas · MassComm · Est. 2025
        <span className={styles.eyebrowLine} />
      </div>

      <h1 className={styles.title}>
        Your <em>Heart,</em><br />On The Air
      </h1>

      <p className={styles.subtitle}>
        An AI-powered digital radio and interactive audio-dedication platform
        built exclusively for the UBian community. Send love, build memories, broadcast pride.
      </p>

      <div className={styles.actions}>
        <Link href="/dedicate" className={styles.btnPrimary}>💌 Send a Dedication</Link>
        <Link href="/wall" className={styles.btnSecondary}>💝 Wall of Love</Link>
      </div>

      <div className={styles.statsBar}>
        <div className={styles.statItem}>
          <span className={styles.statNum}>{stats.deds.toLocaleString()}</span>
          <span className={styles.statLabel}>Dedications Sent</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNum}>{stats.djs}</span>
          <span className={styles.statLabel}>MassComm DJs</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNum}>{stats.live}</span>
          <span className={styles.statLabel}>Live Now</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNum}>{stats.depts}</span>
          <span className={styles.statLabel}>Departments</span>
        </div>
      </div>

      {/* Feature Cards */}
      <div className={styles.featuresSection}>
        <h2 className={styles.featHeading}>Platform Features</h2>
        <div className={styles.featGrid}>
          {FEATURES.map((f, i) => (
            <div key={i} className={styles.featCard}>
              <div className={styles.featIcon}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const FEATURES = [
  { icon: '🎙️', title: 'AI Pre-Production Studio', desc: 'Record 60s voice messages with auto-transcription via OpenAI Whisper, waveform trimming, and audio enhancement.' },
  { icon: '🎵', title: 'AI Mood & Song Matchmaker', desc: 'Pick your vibe — Kilig, Hugot, Chill, UB Pride — and get 3 AI-matched Spotify track suggestions.' },
  { icon: '🛡️', title: 'AI Safety Detector', desc: 'Automated profanity and hate speech scanning on both audio and text before anything goes on air.' },
  { icon: '📡', title: 'Live Stream Dashboard', desc: 'Professional DJ interface with low-latency streaming, soundboard, BGM controls, and real-time queue.' },
  { icon: '🎭', title: 'On-Air Overlay Stickers', desc: 'One-click overlays showing sender/receiver names, song title, and AI-generated subtitles on screen.' },
  { icon: '💬', title: 'Blind Chat', desc: '"Who is this? Give me a clue" — senders stay anonymous until ready. Powered by Socket.io.' },
  { icon: '🔒', title: 'Lowkey / Private Link', desc: 'Send dedications anonymously via a unique private link or direct email for secret confessions.' },
  { icon: '📊', title: 'Sentiment AI & DJ Scorecard', desc: 'Real-time comment sentiment analysis and star-rating system that builds each DJ\'s portfolio.' },
]
