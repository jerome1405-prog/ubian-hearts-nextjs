import React, { useState } from 'react';
import styles from './DJBooth.module.css';

const INITIAL_QUEUE = [
  { id: 1, from: 'Juan', to: 'Maria', mood: '💖 Kilig', song: 'Sinta – Ben&Ben' },
  { id: 2, from: 'Anonymous', to: 'Carl', mood: '💜 Hugot', song: 'Kathang Isip – Ben&Ben' },
  { id: 3, from: 'Sophia', to: '[Private]', mood: '🌊 Chill', song: 'Yellow – Coldplay' },
  { id: 4, from: 'Batch 2025', to: 'UB', mood: '🏫 Pride', song: 'Laban Pilipino – OPM' },
];

const SOUNDS = [
  { emoji: '🎵', label: 'BGM Fade' },
  { emoji: '🔔', label: 'Station ID' },
  { emoji: '💥', label: 'Stinger' },
  { emoji: '🎊', label: 'Applause' },
  { emoji: '❤️', label: 'Heart SFX' },
  { emoji: '🥁', label: 'Drum Roll' },
  { emoji: '🎺', label: 'Fanfare' },
  { emoji: '😂', label: 'Laugh' },
];

export default function DJBooth({ showToast }) {
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [overlay, setOverlay] = useState({ from: 'Juan', to: 'Maria', song: 'Sinta – Ben&Ben', mood: '💖 Kilig' });
  const [showOverlay, setShowOverlay] = useState(true);
  const [reactions, setReactions] = useState(['💖','🥹','💜','😍','🔥']);
  const [airedIds, setAiredIds] = useState([]);

  const airItem = (item) => {
    setOverlay({ from: item.from, to: item.to, song: item.song, mood: item.mood });
    setAiredIds(ids => [...ids, item.id]);
    showToast('📡', 'Now airing!', `${item.from} → ${item.to} is live on air!`);
  };

  const nudge = (emoji) => {
    setReactions(r => [...r, emoji]);
    setTimeout(() => setReactions(r => r.slice(1)), 2500);
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>DJ Command Center 🎙️</h2>
        <p className={styles.sub}>Your live broadcast dashboard. Manage the queue, go live, control the soundboard.</p>

        <div className={styles.grid}>
          <div className={styles.main}>

            {/* LIVE PANEL */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <div className={styles.panelTitle}>
                  🔴 Live Stream
                  <span className={styles.onAir}>ON AIR</span>
                </div>
                <button className={styles.endBtn} onClick={() => showToast('⏹','Session ended','Saved to your portfolio.')}>
                  ⏹ End Session
                </button>
              </div>
              <p className={styles.sessionInfo}>
                Session: <strong>UBian Hearts Afternoon Kilig Session</strong> · 127 watching
              </p>

              <p className={styles.boardLabel}>Soundboard</p>
              <div className={styles.soundboard}>
                {SOUNDS.map((s, i) => (
                  <button key={i} className={styles.soundBtn} onClick={() => showToast('🔊', 'Sound played', s.label)}>
                    <span className={styles.soundEmoji}>{s.emoji}</span>
                    <span className={styles.soundLabel}>{s.label}</span>
                  </button>
                ))}
              </div>

              <p className={styles.boardLabel} style={{ marginTop: '18px' }}>On-Air Overlay Sticker</p>
              {showOverlay && (
                <div className={styles.overlayPreview}>
                  <div className={styles.overlayTitle}>💌 Now Playing — Dedication</div>
                  <div className={styles.overlayText}>From: <strong>{overlay.from}</strong> → To: <strong>{overlay.to}</strong></div>
                  <div className={styles.overlaySub}>🎵 {overlay.song} &nbsp;|&nbsp; {overlay.mood}</div>
                </div>
              )}
              <button className={styles.toggleOverlayBtn} onClick={() => setShowOverlay(v => !v)}>
                {showOverlay ? 'Hide' : 'Show'} Overlay
              </button>
            </div>

            {/* REACTIONS */}
            <div className={styles.panel}>
              <div className={styles.panelTitle} style={{ marginBottom: '14px' }}>⚡ Live Reactions</div>
              <div className={styles.reactionStream}>
                {reactions.map((r, i) => (
                  <span key={i} className={styles.floatEmoji}>{r}</span>
                ))}
              </div>
              <div className={styles.nudgeRow}>
                {['💖','🥹','🔥','👏','😂'].map(e => (
                  <button key={e} className={styles.nudgeBtn} onClick={() => nudge(e)}>{e} Nudge</button>
                ))}
              </div>
            </div>
          </div>

          {/* SIDE */}
          <div className={styles.side}>
            <div className={styles.panel}>
              <div className={styles.panelTitle} style={{ marginBottom: '16px' }}>
                📋 Queue
                <span className={styles.queueHint}>Drag to reorder</span>
              </div>
              {queue.map((item, idx) => (
                <div key={item.id} className={`${styles.queueItem} ${airedIds.includes(item.id) ? styles.aired : ''}`}>
                  <span className={styles.dragHandle}>⠿</span>
                  <div className={styles.queueNum}>{idx + 1}</div>
                  <div className={styles.queueInfo}>
                    <div className={styles.queueNames}>{item.from} → {item.to}</div>
                    <div className={styles.queueMood}>{item.mood} · {item.song}</div>
                  </div>
                  <button
                    className={`${styles.airBtn} ${airedIds.includes(item.id) ? styles.airedBtn : ''}`}
                    onClick={() => airItem(item)}
                  >
                    {airedIds.includes(item.id) ? '✓ On Air' : 'Air'}
                  </button>
                </div>
              ))}
            </div>

            {/* SCORECARD */}
            <div className={styles.panel}>
              <div className={styles.djProfile}>
                <div className={styles.djAvatar}>🎙️</div>
                <div>
                  <div className={styles.djName}>DJ Alexa R.</div>
                  <div className={styles.djRole}>MassComm OJT · 3rd Year</div>
                </div>
              </div>
              <div className={styles.ratingRow}>
                <span className={styles.starRating}>4.8</span>
                <span className={styles.stars}>★★★★★</span>
                <span className={styles.ratingCount}>(132 ratings)</span>
              </div>
              <div className={styles.reachLabel}>Session Reach</div>
              <div className={styles.reachNum}>127 live viewers</div>
              <div className={styles.reachSub}>Total: 3,480 reach this month</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
