'use client'
import { useState } from 'react'
import { showToast } from '@/components/Toast'
import styles from './page.module.css'

const WALL_DATA = [
  { mood:'kilig', from:'Juan D.', to:'Maria S.', msg:'Kahit hindi ko masabi ng harapan, gusto mo lang malaman na mahal kita. Palagi.', song:'Sinta – Ben&Ben', dept:'CICT', reactions:{heart:24,cry:3,fire:8} },
  { mood:'hugot', from:'Anonymous', to:'Carl R.', msg:'Sana sa susunod na life, ikaw pa rin ang maging katabi ko sa klase.', song:'Kathang Isip – Ben&Ben', dept:'Engineering', reactions:{heart:41,cry:18,fire:2} },
  { mood:'chill', from:'Sophia M.', to:'My Blockmates', msg:'Salamat sa lahat ng memories. OJT na tayo. Ingat kayo lagi. UB forever!', song:'Yellow – Coldplay', dept:'MassComm', reactions:{heart:57,cry:9,fire:11} },
  { mood:'pride', from:'Batch 2025', to:'Unibersidad ng Batangas', msg:'Proud UBian! Thank you sa lahat ng naging dahilan ng aming paglago.', song:'Laban Pilipino – OPM', dept:'All Depts', reactions:{heart:93,cry:5,fire:34} },
  { mood:'kilig', from:'Secret Admirer 🌸', to:'You Know Who You Are', msg:'Sana mapansin mo rin sana yung extra pahinga ko para sa iyo sa canteen.', song:'Ikaw at Ako – Moira', dept:'Nursing', reactions:{heart:77,cry:6,fire:19} },
  { mood:'hugot', from:'4th Year BS IT', to:'Thesis Life', msg:'Hindi lang thesis ang kumain ng buhay ko. Kumain ka pa.', song:'Pasilyo – SUD', dept:'CICT', reactions:{heart:109,cry:42,fire:7} },
  { mood:'chill', from:'Alexa R.', to:'Everyone', msg:'Sa lahat ng nagmahal nang tahimik — ikaw ang pinakamatatag.', song:'Falling – Harry Styles', dept:'HRM', reactions:{heart:65,cry:14,fire:5} },
  { mood:'pride', from:'CICT Dept', to:'All UBians', msg:'Isa kang UBian — proud na proud kami sa inyo. Kaya ninyo ito!', song:'UB Hymn', dept:'CICT', reactions:{heart:88,cry:3,fire:27} },
]

const MOOD_LABELS = {
  kilig: '💖 Kilig',
  hugot: '💜 Hugot',
  chill: '🌊 Chill',
  pride: '🏫 UB Pride',
}

export default function WallPage() {
  const [filter, setFilter] = useState('all')
  const [reactions, setReactions] = useState(
    Object.fromEntries(WALL_DATA.map((w, i) => [i, { ...w.reactions }]))
  )

  const filtered = filter === 'all' ? WALL_DATA : WALL_DATA.filter(w => w.mood === filter)

  function react(originalIndex, type) {
    setReactions(prev => ({
      ...prev,
      [originalIndex]: { ...prev[originalIndex], [type]: prev[originalIndex][type] + 1 }
    }))
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>Wall of Love 💝</h1>
        <p className={styles.sub}>Browse dedications from the UBian community.</p>
      </div>

      <div className={styles.filters}>
        {[['all','All'],['kilig','💖 Kilig'],['hugot','💜 Hugot'],['chill','🌊 Chill'],['pride','🏫 UB Pride']].map(([f,l]) => (
          <button key={f} className={`${styles.filterBtn} ${filter===f?styles.active:''}`} onClick={() => setFilter(f)}>{l}</button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((w, i) => {
          const originalIndex = WALL_DATA.indexOf(w)
          return (
            <div key={i} className={`${styles.card} ${styles[w.mood]}`}>
              <span className={`${styles.moodTag} ${styles[w.mood + 'Tag']}`}>{MOOD_LABELS[w.mood]}</span>
              <p className={styles.msg}>"{w.msg}"</p>
              <p className={styles.songLine}>🎵 {w.song} · {w.dept}</p>
              <div className={styles.bottom}>
                <span className={styles.names}>
                  From <strong>{w.from}</strong> → <strong>{w.to}</strong>
                </span>
              </div>
              <div className={styles.reactionRow}>
                <button className={styles.reactionBtn} onClick={() => react(originalIndex, 'heart')}>
                  💖 {reactions[originalIndex].heart}
                </button>
                <button className={styles.reactionBtn} onClick={() => react(originalIndex, 'cry')}>
                  🥹 {reactions[originalIndex].cry}
                </button>
                <button className={styles.reactionBtn} onClick={() => react(originalIndex, 'fire')}>
                  🔥 {reactions[originalIndex].fire}
                </button>
              </div>
              <button className={styles.clueBtn} onClick={() => showToast('🤫', 'Clue request sent!', 'The sender will receive your message.')}>
                🤫 Who is this? Give me a clue
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
