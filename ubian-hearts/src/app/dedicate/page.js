'use client'
import { useState, useRef } from 'react'
import { showToast } from '@/components/Toast'
import styles from './page.module.css'

const SONGS = {
  kilig: [
    { title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', pct: '97%', icon: '🎵' },
    { title: 'Sinta', artist: 'Ben&Ben', pct: '94%', icon: '🎶' },
    { title: 'Ikaw at Ako', artist: 'Moira Dela Torre', pct: '91%', icon: '🎸' },
  ],
  hugot: [
    { title: 'Kathang Isip', artist: 'Ben&Ben', pct: '96%', icon: '🎵' },
    { title: 'Pasilyo', artist: 'SUD', pct: '93%', icon: '🎶' },
    { title: 'Dati', artist: 'Sam Concepcion', pct: '88%', icon: '🎸' },
  ],
  chill: [
    { title: 'Yellow', artist: 'Coldplay', pct: '95%', icon: '🎵' },
    { title: 'Falling', artist: 'Harry Styles', pct: '92%', icon: '🎶' },
    { title: 'Butterflies', artist: 'Kacey Musgraves', pct: '89%', icon: '🎸' },
  ],
  pride: [
    { title: 'Laban Pilipino', artist: 'OPM Compilation', pct: '97%', icon: '🎵' },
    { title: 'UB Hymn', artist: 'University Choir', pct: '99%', icon: '🎶' },
    { title: 'Ako ay Pilipino', artist: 'Classic OPM', pct: '90%', icon: '🎸' },
  ],
}

const TRANSCRIPTS = [
  '"Kahit malayo ka, nandito pa rin ang puso ko para sa iyo..."',
  '"Sana naman pansinin mo rin ako kahit minsan lang..."',
  '"Ikaw talaga yung pinaka-espesyal na tao sa buhay ko."',
  '"Happy ka lang, okay na ako."',
]

export default function DedicatePage() {
  const [mood, setMood] = useState('kilig')
  const [delivery, setDelivery] = useState('air')
  const [visibility, setVisibility] = useState('public')
  const [selectedSong, setSelectedSong] = useState(null)
  const [recording, setRecording] = useState(false)
  const [recSecs, setRecSecs] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [safetyDone, setSafetyDone] = useState(false)
  const [fromName, setFromName] = useState('')
  const [toName, setToName] = useState('')
  const [message, setMessage] = useState('')
  const [dept, setDept] = useState('')
  const timerRef = useRef(null)

  function toggleRecord() {
    if (!recording) {
      setRecording(true)
      setRecSecs(0)
      setTranscript('')
      setSafetyDone(false)
      timerRef.current = setInterval(() => {
        setRecSecs(s => {
          if (s >= 59) { stopRecord(); return 60 }
          return s + 1
        })
      }, 1000)
    } else {
      stopRecord()
    }
  }

  function stopRecord() {
    clearInterval(timerRef.current)
    setRecording(false)
    setTimeout(() => {
      setTranscript(TRANSCRIPTS[Math.floor(Math.random() * TRANSCRIPTS.length)])
      setSafetyDone(true)
    }, 2200)
  }

  function submitDedication() {
    const from = fromName || 'Anonymous'
    const to = toName || 'Someone Special'
    showToast('💌', 'Dedication submitted!', `From ${from} to ${to} — added to DJ queue!`)
    setTimeout(() => {
      if (delivery === 'air') showToast('📡', 'Added to queue!', 'Your dedication is waiting to go live!')
      else if (delivery === 'email') showToast('📧', 'Email sent!', 'Delivered to their inbox.')
      else showToast('🔗', 'Private link created!', 'Share your lowkey dedication link.')
    }, 2500)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>Send a Dedication 💌</h1>
        <p className={styles.sub}>Record your message, pick a mood, get AI song suggestions, and send it on air.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.form}>
          <div className={styles.row}>
            <div className={styles.group}>
              <label>From (Your Name)</label>
              <input value={fromName} onChange={e => setFromName(e.target.value)} placeholder="e.g. Juan dela Cruz" />
            </div>
            <div className={styles.group}>
              <label>To (Recipient)</label>
              <input value={toName} onChange={e => setToName(e.target.value)} placeholder="e.g. Maria Santos" />
            </div>
          </div>

          <div className={styles.group}>
            <label>Department</label>
            <select value={dept} onChange={e => setDept(e.target.value)}>
              <option value="">Select Department</option>
              {['CICT - Computer Science','CICT - Information Technology','Engineering','Nursing','Business Administration','HRM','Education','Arts and Sciences','MassComm'].map(d => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className={styles.group}>
            <label>Mood / Vibe</label>
            <div className={styles.moodGrid}>
              {[['kilig','kilig','💖 Kilig / Romance'],['hugot','hugot','💜 Hugot / Sad'],['chill','chill','🌊 Chill / Mellow'],['pride','pride','🏫 UB Pride']].map(([key,m,l]) => (
                <button key={key} className={`${styles.moodChip} ${mood === m ? styles.selectedChip : ''}`}
                  onClick={() => { setMood(m); setSelectedSong(null) }}>{l}</button>
              ))}
            </div>
          </div>

          <div className={styles.group}>
            <label>Voice Message (up to 60s)</label>
            <div className={styles.recordArea} onClick={toggleRecord}>
              <button className={`${styles.recordBtn} ${recording ? styles.recording : ''}`}>
                {recording ? '⏹' : recSecs > 0 ? '▶️' : '🎙️'}
              </button>
              <p className={styles.recordLabel}>
                {recording
                  ? `Recording... ${recSecs}s / 60s`
                  : recSecs > 0
                    ? (transcript ? `✅ Recorded ${recSecs}s — Transcript ready` : 'AI transcribing...')
                    : 'Click to start recording'}
              </p>
              {recording && (
                <div className={styles.waveform}>
                  {Array.from({length:12},(_,i) => (
                    <div key={i} className={styles.waveBar} style={{animationDelay:`${(i%6)*0.1}s`}} />
                  ))}
                </div>
              )}
              {transcript && <p className={styles.transcript}>🤖 {transcript}</p>}
            </div>
          </div>

          <div className={styles.group}>
            <label>Written Message (Optional)</label>
            <textarea value={message} onChange={e => setMessage(e.target.value)}
              placeholder="Add a personal note..." rows={4} />
          </div>

          <div className={styles.group}>
            <label>Visibility</label>
            <div className={styles.visOpts}>
              <button className={`${styles.visOpt} ${visibility==='public'?styles.selectedVis:''}`} onClick={()=>setVisibility('public')}>
                <span>🌐</span> Public (Wall of Love)
              </button>
              <button className={`${styles.visOpt} ${visibility==='private'?styles.selectedVis:''}`} onClick={()=>setVisibility('private')}>
                <span>🔒</span> Private (Lowkey Link)
              </button>
            </div>
          </div>

          <div className={styles.group}>
            <label>Delivery Method</label>
            <div className={styles.deliveryOpts}>
              {[
                ['air','📡','On-Air','DJ plays it live'],
                ['email','📧','Direct Email','Straight to inbox'],
                ['link','🔗','Private Link','Send secretly']
              ].map(([d,icon,title,desc]) => (
                <button key={d} className={`${styles.deliveryOpt} ${delivery===d?styles.selectedDel:''}`} onClick={()=>setDelivery(d)}>
                  <span className={styles.optIcon}>{icon}</span>
                  <span className={styles.optLabel}>{title}</span>
                  <span className={styles.optDesc}>{desc}</span>
                </button>
              ))}
            </div>
          </div>

          <button className={styles.submitBtn} onClick={submitDedication}>💌 Submit Dedication</button>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>🤖</div>
            <h3>AI Song Matchmaker</h3>
            <p className={styles.cardSub}>Based on your <strong style={{color:'var(--crimson)'}}>{mood}</strong> mood:</p>
            {SONGS[mood].map((s, i) => (
              <div key={i} className={`${styles.songItem} ${selectedSong===i?styles.selectedSong:''}`}
                onClick={() => setSelectedSong(i)}>
                <div className={styles.songArt}>{s.icon}</div>
                <div className={styles.songInfo}>
                  <div className={styles.songTitle}>{s.title}</div>
                  <div className={styles.songArtist}>{s.artist}</div>
                </div>
                <div className={styles.songMatch}>{s.pct}</div>
              </div>
            ))}
          </div>

          <div className={styles.card}>
            <div className={styles.cardIcon}>🛡️</div>
            <h3>AI Safety Check</h3>
            <div className={styles.safetyList}>
              <div className={styles.safetyItem}><span className={styles.ok}>✅</span> No profanity detected</div>
              <div className={styles.safetyItem}><span className={styles.ok}>✅</span> No hate speech detected</div>
              <div className={styles.safetyItem}><span className={styles.ok}>✅</span> Meets MassComm standards</div>
              <div className={styles.safetyItem}>
                {safetyDone
                  ? <><span className={styles.ok}>✅</span> Voice message cleared</>
                  : <><span className={styles.wait}>⏳</span> Awaiting voice submission</>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
