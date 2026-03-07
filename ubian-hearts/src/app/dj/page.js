'use client'
import { useState } from 'react'
import { showToast } from '@/components/Toast'
import styles from './page.module.css'

const INITIAL_QUEUE = [
  { id:1, from:'Juan', to:'Maria', song:'Sinta – Ben&Ben', mood:'💖 Kilig' },
  { id:2, from:'Anonymous', to:'Carl', song:'Kathang Isip – Ben&Ben', mood:'💜 Hugot' },
  { id:3, from:'Sophia', to:'[Private]', song:'Yellow – Coldplay', mood:'🌊 Chill' },
  { id:4, from:'Batch 2025', to:'UB', song:'Laban Pilipino – OPM', mood:'🏫 Pride' },
]

const SOUNDS = [
  { emoji:'🎵', label:'BGM Fade' },
  { emoji:'🔔', label:'Station ID' },
  { emoji:'💥', label:'Stinger' },
  { emoji:'🎊', label:'Applause' },
  { emoji:'❤️', label:'Heart SFX' },
  { emoji:'🥁', label:'Drum Roll' },
  { emoji:'🎺', label:'Fanfare' },
  { emoji:'😂', label:'Laugh' },
]

export default function DJPage() {
  const [queue, setQueue] = useState(INITIAL_QUEUE)
  const [overlay, setOverlay] = useState({ from:'Juan', to:'Maria', song:'Sinta – Ben&Ben', mood:'💖 Kilig' })
  const [overlayVisible, setOverlayVisible] = useState(true)
  const [reactions, setReactions] = useState(['💖','🥹','💜','😍','🔥'])
  const [airedIds, setAiredIds] = useState([])

  function airDedication(item) {
    setOverlay(item)
    setOverlayVisible(true)
    setAiredIds(prev => [...prev, item.id])
    showToast('📡', 'Now airing!', `${item.from} → ${item.to} is live on air!`)
  }

  function nudge(emoji) {
    setReactions(prev => [...prev, emoji])
    setTimeout(() => setReactions(prev => prev.slice(1)), 2500)
  }

  function playSound(label) {
    showToast('🔊', 'Sound played', label)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>DJ Command Center 🎙️</h1>
        <p className={styles.sub}>Your live broadcast dashboard. Manage the queue, go live, control the soundboard.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.main}>
          {/* LIVE PANEL */}
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitle}>
                🔴 Live Stream Control
                <span className={styles.onAir}>ON AIR</span>
              </div>
              <button className={styles.endBtn} onClick={() => showToast('⏹', 'Session ended', 'Saved to your portfolio.')}>
                ⏹ End Session
              </button>
            </div>
            <p className={styles.sessionInfo}>Session: <strong>UBian Hearts Afternoon Kilig Session</strong> · 127 watching</p>

            <p className={styles.sectionLabel}>Soundboard</p>
            <div className={styles.soundboard}>
              {SOUNDS.map((s,i) => (
                <button key={i} className={styles.soundBtn} onClick={() => playSound(s.label)}>
                  <span className={styles.soundEmoji}>{s.emoji}</span>
                  <span className={styles.soundLabel}>{s.label}</span>
                </button>
              ))}
            </div>

            <p className={styles.sectionLabel} style={{marginTop:'20px'}}>On-Air Overlay Sticker</p>
            {overlayVisible && (
              <div className={styles.overlay}>
                <div className={styles.overlayTitle}>💌 Now Playing — Dedication</div>
                <div className={styles.overlayText}>From: <strong>{overlay.from}</strong> → To: <strong>{overlay.to}</strong></div>
                <div className={styles.overlaySub}>🎵 {overlay.song} &nbsp;|&nbsp; {overlay.mood}</div>
              </div>
            )}
            <button className={styles.toggleBtn} onClick={() => setOverlayVisible(v => !v)}>
              {overlayVisible ? 'Hide Overlay' : 'Show Overlay'}
            </button>
          </div>

          {/* REACTIONS */}
          <div className={styles.panel}>
            <div className={styles.panelTitle} style={{marginBottom:'14px'}}>⚡ Live Reactions</div>
            <div className={styles.reactionStream}>
              {reactions.map((r,i) => (
                <span key={i} className={styles.reactionFloat}>{r}</span>
              ))}
            </div>
            <div className={styles.nudgeRow}>
              {[['💖','Kilig'],['🥹','Hugot'],['🔥','Fire'],['👏','Clap'],['😂','Haha']].map(([e,l]) => (
                <button key={l} className={styles.nudgeBtn} onClick={() => nudge(e)}>{e} {l}</button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.side}>
          {/* QUEUE */}
          <div className={styles.panel}>
            <div className={styles.panelTitle} style={{marginBottom:'16px'}}>
              📋 Dedication Queue
              <span className={styles.queueHint}>tap Air to broadcast</span>
            </div>
            {queue.map((item, idx) => (
              <div key={item.id} className={`${styles.queueItem} ${airedIds.includes(item.id) ? styles.aired : ''}`}>
                <div className={styles.queueNum}>{idx+1}</div>
                <div className={styles.queueInfo}>
                  <div className={styles.queueNames}>{item.from} → {item.to}</div>
                  <div className={styles.queueMood}>{item.mood} · {item.song}</div>
                </div>
                <button
                  className={`${styles.airBtn} ${airedIds.includes(item.id) ? styles.airedBtn : ''}`}
                  onClick={() => airDedication(item)}
                >
                  {airedIds.includes(item.id) ? '✓ On Air' : 'Air'}
                </button>
              </div>
            ))}
          </div>

          {/* DJ SCORECARD */}
          <div className={styles.panel}>
            <div className={styles.djProfile}>
              <div className={styles.djAvatar}>🎙️</div>
              <div>
                <div className={styles.djName}>DJ Alexa R.</div>
                <div className={styles.djRole}>MassComm OJT · 3rd Year</div>
              </div>
            </div>
            <div className={styles.ratingRow}>
              <span className={styles.ratingNum}>4.8</span>
              <span className={styles.stars}>★★★★★</span>
              <span className={styles.ratingCount}>(132 ratings)</span>
            </div>
            <div className={styles.reach}>
              <div className={styles.reachLabel}>Session Reach</div>
              <div className={styles.reachNum}>127 live viewers</div>
              <div className={styles.reachSub}>Total: 3,480 reach this month</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
