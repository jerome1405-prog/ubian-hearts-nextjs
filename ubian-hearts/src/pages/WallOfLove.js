import React, { useState } from 'react';
import styles from './WallOfLove.module.css';

const WALL_DATA = [
  { mood: 'kilig', from: 'Juan D.', to: 'Maria S.', msg: '"Kahit hindi ko masabi ng harapan, gusto mo lang malaman na mahal kita. Palagi."', song: 'Sinta – Ben&Ben', dept: 'CICT', reactions: { heart: 24, cry: 3, fire: 8 } },
  { mood: 'hugot', from: 'Anonymous', to: 'Carl R.', msg: '"Sana sa susunod na life, ikaw pa rin ang maging katabi ko sa klase."', song: 'Kathang Isip – Ben&Ben', dept: 'Engineering', reactions: { heart: 41, cry: 18, fire: 2 } },
  { mood: 'chill', from: 'Sophia M.', to: 'My Blockmates', msg: '"Salamat sa lahat ng memories. OJT na tayo. Ingat kayo lagi. UB forever!"', song: 'Yellow – Coldplay', dept: 'MassComm', reactions: { heart: 57, cry: 9, fire: 11 } },
  { mood: 'pride', from: 'Batch 2025', to: 'Unibersidad ng Batangas', msg: '"Proud UBian! Thank you sa lahat ng naging dahilan ng aming paglago."', song: 'Laban Pilipino – OPM', dept: 'All Depts', reactions: { heart: 93, cry: 5, fire: 34 } },
  { mood: 'kilig', from: 'Secret Admirer 🌸', to: 'You Know Who You Are', msg: '"Sana mapansin mo rin sana yung extra pahinga ko para sa iyo sa canteen."', song: 'Ikaw at Ako – Moira', dept: 'Nursing', reactions: { heart: 77, cry: 6, fire: 19 } },
  { mood: 'hugot', from: '4th Year BS IT', to: 'Thesis Life', msg: '"Hindi lang thesis ang kumain ng buhay ko. Kumain ka pa."', song: 'Pasilyo – SUD', dept: 'CICT', reactions: { heart: 109, cry: 42, fire: 7 } },
];

const MOOD_LABELS = { kilig: '💖 Kilig', hugot: '💜 Hugot', chill: '🌊 Chill', pride: '🏫 UB Pride' };

function WallCard({ data, onClue, onReact }) {
  const [reacts, setReacts] = useState({ ...data.reactions });

  const bump = (key) => setReacts(r => ({ ...r, [key]: r[key] + 1 }));

  return (
    <div className={`${styles.card} ${styles[data.mood]}`}>
      <span className={`${styles.moodTag} ${styles[data.mood]}`}>{MOOD_LABELS[data.mood]}</span>
      <p className={styles.msg}>{data.msg}</p>
      <p className={styles.song}>🎵 {data.song} · {data.dept}</p>
      <div className={styles.from}>
        From <strong>{data.from}</strong> → <strong>{data.to}</strong>
      </div>
      <div className={styles.reactions}>
        <button className={styles.reactBtn} onClick={() => bump('heart')}>💖 {reacts.heart}</button>
        <button className={styles.reactBtn} onClick={() => bump('cry')}>🥹 {reacts.cry}</button>
        <button className={styles.reactBtn} onClick={() => bump('fire')}>🔥 {reacts.fire}</button>
      </div>
      <button className={styles.clueBtn} onClick={onClue}>🤫 Who is this? Give me a clue</button>
    </div>
  );
}

export default function WallOfLove({ showToast }) {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? WALL_DATA : WALL_DATA.filter(w => w.mood === filter);

  const filters = [
    ['all', 'All'],
    ['kilig', '💖 Kilig'],
    ['hugot', '💜 Hugot'],
    ['chill', '🌊 Chill'],
    ['pride', '🏫 UB Pride'],
  ];

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Wall of Love 💝</h2>
        <p className={styles.sub}>Browse dedications from the UBian community.</p>

        <div className={styles.filters}>
          {filters.map(([val, label]) => (
            <button
              key={val}
              className={`${styles.filterBtn} ${filter === val ? styles.active : ''}`}
              onClick={() => setFilter(val)}
            >{label}</button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((d, i) => (
            <WallCard
              key={i}
              data={d}
              onClue={() => showToast('🤫', 'Clue request sent!', 'The sender will receive your request.')}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
