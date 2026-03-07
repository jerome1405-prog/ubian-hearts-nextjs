import React, { useEffect, useState } from 'react';
import styles from './Hero.module.css';

const HEARTS = ['💖','💗','💝','💕','❤️','🌹','💌'];

function FloatingHeart({ emoji, style }) {
  return <span className={styles.heartFloat} style={style}>{emoji}</span>;
}

export default function Hero({ navigate }) {
  const [hearts, setHearts] = useState([]);
  const [dedCount, setDedCount] = useState(1247);
  const [liveCount, setLiveCount] = useState(3);

  useEffect(() => {
    const arr = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
      style: {
        left: Math.random() * 100 + '%',
        animationDuration: (6 + Math.random() * 8) + 's',
        animationDelay: (Math.random() * 8) + 's',
        fontSize: (0.8 + Math.random() * 1.4) + 'rem',
      }
    }));
    setHearts(arr);

    const interval = setInterval(() => {
      if (Math.random() > 0.7) setDedCount(c => c + 1);
      if (Math.random() > 0.85) setLiveCount(c => Math.max(1, c + (Math.random() > 0.5 ? 1 : -1)));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.heartsContainer}>
        {hearts.map(h => <FloatingHeart key={h.id} emoji={h.emoji} style={h.style} />)}
      </div>

      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          University of Batangas · MassComm · Est. 2025
          <span className={styles.eyebrowLine} />
        </div>

        <h1 className={styles.title}>
          Your <em>Heart,</em><br />On The Air
        </h1>

        <p className={styles.sub}>
          An AI-powered digital radio and interactive audio-dedication platform
          built exclusively for the UBian community. Send love, build memories, broadcast pride.
        </p>

        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={() => navigate('dedicate')}>
            💌 Send a Dedication
          </button>
          <button className={styles.btnSecondary} onClick={() => navigate('wall')}>
            💝 Wall of Love
          </button>
        </div>

        <div className={styles.statsBar}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{dedCount.toLocaleString()}</span>
            <span className={styles.statLabel}>Dedications Sent</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>38</span>
            <span className={styles.statLabel}>MassComm DJs</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{liveCount}</span>
            <span className={styles.statLabel}>Live Now</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>9</span>
            <span className={styles.statLabel}>Departments</span>
          </div>
        </div>
      </div>
    </section>
  );
}
