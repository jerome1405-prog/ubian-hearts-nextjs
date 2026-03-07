import React from 'react';
import styles from './Analytics.module.css';

const METRICS = [
  { val: '1,247', label: 'Total Dedications', change: '↑ +48 today' },
  { val: '127',   label: 'Live Viewers',       change: '↑ +12 last 5min' },
  { val: '4.8★',  label: 'Avg DJ Rating',      change: '↑ +0.2 this week' },
  { val: '89%',   label: 'Positive Sentiment', change: '↑ +3% this hour' },
];

const MOODS = [
  { label: '💖 Kilig/Romance', count: 612, pct: 72, color: 'linear-gradient(90deg,#4ecdc4,#26d07b)' },
  { label: '💜 Hugot/Sad',     count: 348, pct: 41, color: 'linear-gradient(90deg,#7c5cbf,#4a3080)' },
  { label: '🌊 Chill/Mellow',  count: 196, pct: 23, color: 'linear-gradient(90deg,#4ecdc4,#1a9b97)' },
  { label: '🏫 UB Pride',      count: 91,  pct: 11, color: 'linear-gradient(90deg,#C8102E,#F5C842)' },
];

export default function Analytics() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Sentiment & Analytics 📊</h2>
        <p className={styles.sub}>Real-time AI audience analysis and platform-wide stats.</p>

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
            {[
              { label: 'Positive', pct: 89, color: 'linear-gradient(90deg,#4ecdc4,#26d07b)' },
              { label: 'Neutral',  pct: 8,  color: 'linear-gradient(90deg,#f5c842,#f0a500)' },
              { label: 'Negative', pct: 3,  color: 'linear-gradient(90deg,#ff6b8a,#c8102e)' },
            ].map((s, i) => (
              <div key={i} className={styles.sentRow}>
                <span className={styles.sentLabel}>{s.label}</span>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${s.pct}%`, background: s.color }} />
                </div>
                <span className={styles.barPct}>{s.pct}%</span>
              </div>
            ))}
            <p className={styles.aiSummary}>
              🤖 AI vibe summary: <strong style={{ color: '#4ecdc4' }}>Overwhelmingly positive — kilig energy is at its peak!</strong>
            </p>
          </div>

          {/* MOOD BREAKDOWN */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>📈 Dedications by Mood</h3>
            {MOODS.map((m, i) => (
              <div key={i} className={styles.moodRow}>
                <div className={styles.moodMeta}>
                  <span>{m.label}</span>
                  <span className={styles.moodCount}>{m.count}</span>
                </div>
                <div className={styles.barTrack} style={{ height: '10px' }}>
                  <div className={styles.barFill} style={{ width: `${m.pct}%`, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
