import React, { useState, useRef } from 'react';
import styles from './Dedicate.module.css';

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
};

const TRANSCRIPTS = [
  '"Kahit malayo ka, nandito pa rin ang puso ko para sa iyo..."',
  '"Sana naman pansinin mo rin ako kahit minsan lang..."',
  '"Ikaw talaga yung pinaka-espesyal na tao sa buhay ko."',
  '"Happy ka lang, okay na ako."',
];

export default function Dedicate({ showToast }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [dept, setDept] = useState('');
  const [mood, setMood] = useState('kilig');
  const [message, setMessage] = useState('');
  const [delivery, setDelivery] = useState('air');
  const [visibility, setVisibility] = useState('public');
  const [selectedSong, setSelectedSong] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [safetyDone, setSafetyDone] = useState(false);
  const timerRef = useRef(null);

  const toggleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setRecSeconds(0);
      setTranscript('');
      setSafetyDone(false);
      let s = 0;
      timerRef.current = setInterval(() => {
        s++;
        setRecSeconds(s);
        if (s >= 60) stopRecord(s);
      }, 1000);
    } else {
      stopRecord(recSeconds);
    }
  };

  const stopRecord = (s) => {
    clearInterval(timerRef.current);
    setIsRecording(false);
    setTimeout(() => {
      const t = TRANSCRIPTS[Math.floor(Math.random() * TRANSCRIPTS.length)];
      setTranscript(t);
      setSafetyDone(true);
    }, 2200);
  };

  const handleSubmit = () => {
    const sender = from || 'Anonymous';
    const receiver = to || 'Someone Special';
    showToast('💌', 'Dedication submitted!', `From ${sender} to ${receiver} — added to the queue!`);
    setTimeout(() => {
      if (delivery === 'air') showToast('📡', 'Added to queue!', 'Your dedication is waiting to go live!');
      else if (delivery === 'email') showToast('📧', 'Email sent!', 'Your dedication was delivered to their inbox.');
      else showToast('🔗', 'Private link created!', 'Copy and share your lowkey dedication link.');
    }, 2600);
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Send a Dedication 💌</h2>
        <p className={styles.sub}>Record your message, pick a mood, get AI song suggestions, and send it on air.</p>

        <div className={styles.layout}>
          {/* FORM */}
          <div className={styles.form}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>From (Your Name)</label>
                <input placeholder="e.g. Juan dela Cruz" value={from} onChange={e => setFrom(e.target.value)} />
              </div>
              <div className={styles.field}>
                <label>To (Recipient)</label>
                <input placeholder="e.g. Maria Santos" value={to} onChange={e => setTo(e.target.value)} />
              </div>
            </div>

            <div className={styles.field}>
              <label>Department</label>
              <select value={dept} onChange={e => setDept(e.target.value)}>
                <option value="">Select Department</option>
                <option>CICT - Computer Science</option>
                <option>CICT - Information Technology</option>
                <option>Engineering</option>
                <option>Nursing</option>
                <option>Business Administration</option>
                <option>HRM - Hotel & Restaurant Mgmt</option>
                <option>Education</option>
                <option>Arts & Sciences</option>
                <option>MassComm</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Mood / Vibe</label>
              <div className={styles.moodGrid}>
                {[['kilig','💖 Kilig'],['hugot','💜 Hugot'],['chill','🌊 Chill'],['pride','🏫 UB Pride']].map(([val, label]) => (
                  <button
                    key={val}
                    className={`${styles.moodChip} ${mood === val ? styles.selected : ''}`}
                    onClick={() => { setMood(val); setSelectedSong(null); }}
                  >{label}</button>
                ))}
              </div>
            </div>

            <div className={styles.field}>
              <label>Voice Message (up to 60s)</label>
              <div className={styles.recordArea} onClick={toggleRecord}>
                <button className={`${styles.recordBtn} ${isRecording ? styles.recording : ''}`}>
                  {isRecording ? '⏹' : recSeconds > 0 ? '▶️' : '🎙️'}
                </button>
                <p className={styles.recordLabel}>
                  {isRecording
                    ? `Recording... ${recSeconds}s / 60s`
                    : recSeconds > 0
                    ? transcript ? `✅ ${recSeconds}s recorded — Transcript ready` : `✅ ${recSeconds}s recorded — AI transcribing...`
                    : 'Click to start recording'}
                </p>
                {isRecording && (
                  <div className={styles.waveform}>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className={styles.waveBar} style={{ animationDelay: `${(i * 0.08) % 0.5}s` }} />
                    ))}
                  </div>
                )}
                {transcript && <p className={styles.transcript}>🤖 {transcript}</p>}
              </div>
            </div>

            <div className={styles.field}>
              <label>Written Message (Optional)</label>
              <textarea
                placeholder="Add a personal note to go with your voice message..."
                value={message}
                onChange={e => setMessage(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label>Visibility</label>
              <div className={styles.visOpts}>
                {[['public','🌐','Public','Wall of Love'],['private','🔒','Private','Lowkey Link']].map(([val, icon, label, desc]) => (
                  <button
                    key={val}
                    className={`${styles.visOpt} ${visibility === val ? styles.selected : ''}`}
                    onClick={() => setVisibility(val)}
                  >
                    <span>{icon}</span>{label}
                    <small>{desc}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.field}>
              <label>Delivery Method</label>
              <div className={styles.deliveryOpts}>
                {[['air','📡','On-Air','DJ plays it live'],['email','📧','Direct Email','Straight to inbox'],['link','🔗','Private Link','Send secretly']].map(([val, icon, label, desc]) => (
                  <button
                    key={val}
                    className={`${styles.deliveryOpt} ${delivery === val ? styles.selected : ''}`}
                    onClick={() => setDelivery(val)}
                  >
                    <span className={styles.dIcon}>{icon}</span>
                    <span className={styles.dLabel}>{label}</span>
                    <span className={styles.dDesc}>{desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <button className={styles.submitBtn} onClick={handleSubmit}>💌 Submit Dedication</button>
          </div>

          {/* SIDEBAR */}
          <div className={styles.sidebar}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🤖</div>
              <h3>AI Song Matchmaker</h3>
              <p style={{ marginBottom: '16px', fontSize: '0.88rem', color: 'var(--muted)' }}>
                Based on your <strong style={{ color: 'var(--crimson)' }}>{mood}</strong> mood:
              </p>
              {SONGS[mood].map((s, i) => (
                <div
                  key={i}
                  className={`${styles.songItem} ${selectedSong === i ? styles.songSelected : ''}`}
                  onClick={() => setSelectedSong(i)}
                >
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
                <div className={styles.safetyItem}><span style={{color:'#4ecdc4'}}>✅</span> No profanity detected</div>
                <div className={styles.safetyItem}><span style={{color:'#4ecdc4'}}>✅</span> No hate speech detected</div>
                <div className={styles.safetyItem}><span style={{color:'#4ecdc4'}}>✅</span> Meets MassComm standards</div>
                <div className={styles.safetyItem}>
                  <span style={{color: safetyDone ? '#4ecdc4' : '#f5c842'}}>{safetyDone ? '✅' : '⏳'}</span>
                  {safetyDone ? 'Voice message cleared for air' : 'Awaiting voice submission'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
