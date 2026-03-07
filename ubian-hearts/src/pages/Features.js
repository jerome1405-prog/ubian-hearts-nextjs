import React from 'react';
import styles from './Features.module.css';

const FEATURES = [
  { icon: '🎙️', title: 'AI Pre-Production Studio', desc: 'Record up to 60-second voice messages. Auto-transcription via OpenAI Whisper, waveform trimming, audio speed control, and quality enhancement — all in-browser.' },
  { icon: '🎵', title: 'AI Mood & Song Matchmaker', desc: 'Choose your vibe — Kilig, Hugot, Chill, or UB Pride — and let the AI suggest 3 perfectly matched Spotify tracks to accompany your dedication.' },
  { icon: '🛡️', title: 'AI Policy & Profanity Detector', desc: 'Automated safety scanning on both audio and text. Keeps the airwaves clean and MassComm-ethical before any content goes live.' },
  { icon: '📡', title: 'Live Stream Dashboard', desc: 'A professional DJ interface powered by Agora.io/Mux for low-latency streaming with a built-in soundboard, BGM controls, and real-time queue management.' },
  { icon: '🎭', title: 'On-Air Overlay Stickers', desc: 'One-click graphic overlays display sender/receiver names, song title, and subtitles on viewers\' screens during live broadcasts.' },
  { icon: '💬', title: 'Interactive Blind Chat', desc: '"Who is this? Give me a clue" — senders stay anonymous until ready to reveal. Secure real-time chat powered by Socket.io.' },
  { icon: '🔒', title: 'Lowkey / Private Link', desc: 'Send dedications anonymously via a unique private link or direct email — perfect for kilig confessions that aren\'t quite ready for the Wall of Love.' },
  { icon: '📊', title: 'Sentiment AI & DJ Scorecard', desc: 'Real-time comment sentiment analysis (Positive / Neutral / Negative) plus a star-rating system that builds each DJ\'s professional portfolio.' },
];

export default function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Platform Features</h2>
        <p className={styles.sub}>Everything you need — from pre-production to going live.</p>
        <div className={styles.grid}>
          {FEATURES.map((f, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.icon}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
