import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PERSONAL } from '../config'
import styles from './Intro.module.css'

const EASE = [0.16, 1, 0.3, 1]

export default function Intro({ onComplete }) {
  const reduce = useReducedMotion()
  const [exiting, setExiting] = useState(false)
  const doneRef = useRef(false)
  const completedRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    onComplete?.()
  }, [onComplete])

  const startExit = useCallback(() => {
    if (doneRef.current) return
    setExiting(true)
  }, [])

  // Reduced motion: skip the whole sequence immediately.
  useEffect(() => {
    if (reduce) finish()
  }, [reduce, finish])

  useEffect(() => {
    if (reduce) return

    document.documentElement.classList.add('intro-active')

    const hold = setTimeout(startExit, 1750)
    const safety = setTimeout(finish, 4600)

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        startExit()
      }
    }
    const onWheel = () => startExit()

    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onWheel, { passive: true })

    return () => {
      clearTimeout(hold)
      clearTimeout(safety)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onWheel)
      document.documentElement.classList.remove('intro-active')
    }
  }, [reduce, startExit, finish])

  const handleAnimationComplete = () => {
    if (exiting) finish()
  }

  if (reduce) return null

  return (
    <motion.div
      className={styles.root}
      initial={false}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: exiting ? 0.9 : 0, ease: EASE }}
      onAnimationComplete={handleAnimationComplete}
      onClick={startExit}
      aria-hidden={exiting || undefined}
    >
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.stage} aria-hidden="true">
        <motion.h1
          className={styles.name}
          initial={{ opacity: 0, filter: 'blur(22px)', scale: 1.06, y: 10 }}
          animate={
            exiting
              ? { opacity: 0, filter: 'blur(12px)', scale: 1.02, y: -14 }
              : { opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }
          }
          transition={{
            duration: exiting ? 0.7 : 1.25,
            delay: exiting ? 0 : 0.2,
            ease: EASE,
          }}
        >
          Shafey Ali
        </motion.h1>

        <motion.div
          className={styles.rule}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={exiting ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
          transition={{ duration: exiting ? 0.5 : 1, delay: exiting ? 0 : 0.75, ease: EASE }}
          aria-hidden="true"
        />

        <motion.p
          className={styles.role}
          initial={{ opacity: 0 }}
          animate={exiting ? { opacity: 0 } : { opacity: 0.55 }}
          transition={{ duration: exiting ? 0.4 : 0.9, delay: exiting ? 0 : 1.05, ease: EASE }}
        >
          {PERSONAL.title}
        </motion.p>
      </div>

      <button
        type="button"
        className={styles.skip}
        onClick={(e) => {
          e.stopPropagation()
          startExit()
        }}
      >
        Skip intro
      </button>
    </motion.div>
  )
}
