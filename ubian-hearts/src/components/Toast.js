'use client'
import { useEffect, useState } from 'react'
import styles from './Toast.module.css'

let toastCallback = null
export function showToast(icon, title, sub) {
  if (toastCallback) toastCallback({ icon, title, sub })
}

export default function Toast() {
  const [toast, setToast] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    toastCallback = (data) => {
      setToast(data)
      setVisible(true)
      setTimeout(() => setVisible(false), 3500)
    }
  }, [])

  if (!toast) return null

  return (
    <div className={`${styles.toast} ${visible ? styles.show : ''}`}>
      <span className={styles.icon}>{toast.icon}</span>
      <div>
        <strong className={styles.title}>{toast.title}</strong>
        <span className={styles.sub}>{toast.sub}</span>
      </div>
    </div>
  )
}
