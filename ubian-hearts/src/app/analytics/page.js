'use client'
import styles from './page.module.css'

const METRICS = [
  { val: '1,247', label: 'Total Dedications', change: '↑ +48 today' },
  { val: '127', label: 'Live Viewers', change: '↑ +12 last 5min' },
  { val: '4.8★', label: 'Avg DJ Rating', change: '↑ +0.2 this week' },
  { val: '89%', label: 'Positive Sentiment', change: '↑ +3% this hour' },
]

const MOODS = [
  { label: '💖 Kilig/Romance', count: 612, pct: 72, color: 'linear-gradient(90deg,#4ecdc4,#26d07b)' },
  { label: '💜 Hugot/Sad', count: 348, pct: 41, color: 'linear-gradient(90deg,#7c5cbf,#4a3080)' },
  { label: '🌊 Chill/Mellow', count: 196, pct: 23, color: 'linear-gradient(90deg,#4ecdc4,#1a9b97)' },
  { label: '🏫 UB Pride', count: 91, pct: 11, color: 'linear-gradient(90deg,#c8102e,#f5c842)' },
]

const TOP_DJS = [
  { name: 'DJ Alexa R.', rating: 4.8, sessions: 12, reach: '3,480' },
  { name: 'DJ Marco T.', rating: 4.7, sessions: 9, reach: '2,910' },
  { name: 'DJ Sofia L.', rating: 4.6, sessions: 7, reach: '2,100' },
  { name: 'DJ Carl M.', rating: 4.5, sessions: 6, reach: '1,750' },
]

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>Sentiment and Analytics 📊</h1>
        <p className={styles.sub}>Real-time AI audience analysis and platform-wide stats.</p>
      </div>

      {/* METRICS */}
      <div className={styles.metricsGrid}>
        {METRICS.map((m, i) => (
          <div key={i} className={styles.metricCard}>
            <span className={styles.metricVal}>{m.val}</span>
            <div className={styles.metricLabel}>{m.label}</div>
            <div className={styles.metricChange}>{m.change}</div>
          </div>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        {/* SENTIMENT */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🧠 Live Sentiment AI</h3>
          <div className={styles.sentimentBars}>
            {[['Positive','89%',89,'linear-gradient(90deg,#4ecdc4,#26d07b)'],
              ['Neutral','8%',8,'linear-gradient(90deg,#f5c842,#f0a500)'],
              ['Negative','3%',3,'linear-gradient(90deg,#ff6b8a,#c8102e)']
            ].map(([label,pct,w,bg]) => (
              <div key={label} className={styles.sentRow}>
                <span className={styles.sentLabel}>{label}</span>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{width:`${w}%`,background:bg}} />
                </div>
                <span className={styles.sentPct}>{pct}</span>
              </div>
            ))}
          </div>
          <p className={styles.aiVibe}>
            🤖 AI vibe: <strong style={{color:'#4ecdc4'}}>Overwhelmingly positive — kilig energy is at its peak!</strong>
          </p>
        </div>

        {/* MOOD BREAKDOWN */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📈 Dedications by Mood</h3>
          <div className={styles.moodBars}>
            {MOODS.map((m, i) => (
              <div key={i} className={styles.moodRow}>
                <div className={styles.moodRowTop}>
                  <span>{m.label}</span>
                  <span style={{color:'var(--gold)'}}>{m.count}</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{width:`${m.pct}%`,background:m.color}} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TOP DJS */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🎙️ Top DJs This Month</h3>
          <div className={styles.djList}>
            {TOP_DJS.map((dj, i) => (
              <div key={i} className={styles.djRow}>
                <div className={styles.djRank}>{i + 1}</div>
                <div className={styles.djInfo}>
                  <div className={styles.djName}>{dj.name}</div>
                  <div className={styles.djStats}>{dj.sessions} sessions · {dj.reach} reach</div>
                </div>
                <div className={styles.djRating}>
                  <span style={{color:'var(--gold)'}}>★</span> {dj.rating}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DEPT BREAKDOWN */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🏫 Top Sending Departments</h3>
          <div className={styles.deptList}>
            {[
              ['CICT','342','27%'],
              ['Engineering','218','17%'],
              ['Nursing','196','16%'],
              ['Business Admin','181','15%'],
              ['MassComm','154','12%'],
              ['Others','156','13%'],
            ].map(([dept,count,pct]) => (
              <div key={dept} className={styles.deptRow}>
                <span className={styles.deptName}>{dept}</span>
                <span className={styles.deptCount}>{count}</span>
                <span className={styles.deptPct}>{pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
