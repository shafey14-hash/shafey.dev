import { useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import styles from './ScrollUI.module.css'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  return <motion.div className={styles.progress} style={{ scaleX }} aria-hidden="true" />
}

export function BackToTop() {
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const next = v > 900
    setVisible((prev) => (prev === next ? prev : next))
  })

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <motion.button
      type="button"
      className={styles.backToTop}
      onClick={handleClick}
      aria-label="Back to top"
      initial={false}
      animate={
        visible
          ? { opacity: 1, y: 0, pointerEvents: 'auto' }
          : { opacity: 0, y: 16, pointerEvents: 'none' }
      }
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <ArrowUp size={16} strokeWidth={1.6} />
    </motion.button>
  )
}
