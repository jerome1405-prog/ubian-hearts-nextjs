import React, { useState } from 'react';
import styles from './LoginModal.module.css';

export default function LoginModal({ open, onClose, showToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email.endsWith('@ub.edu.ph') || email === '') {
      onClose();
      showToast('✅', 'Welcome, UBian!', 'You are now signed in.');
    } else {
      showToast('❌', 'Access Denied', 'Only @ub.edu.ph emails are allowed.');
    }
  };

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <h2 className={styles.title}>Welcome to UBian Hearts 💌</h2>
        <p className={styles.desc}>
          Sign in using your University of Batangas email. Only <strong>@ub.edu.ph</strong> accounts are accepted.
        </p>
        <div className={styles.field}>
          <label>UB Email</label>
          <input
            type="email"
            placeholder="yourname@ub.edu.ph"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <button className={styles.submitBtn} onClick={handleLogin}>
          Sign In with Firebase Auth
        </button>
        <p className={styles.note}>Only @ub.edu.ph emails are allowed</p>
      </div>
    </div>
  );
}
