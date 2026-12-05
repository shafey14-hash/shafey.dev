import { useRef } from 'react'
import { motion, useReducedMotion, useInView } from 'framer-motion'
import styles from './Reveal.module.css'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Scroll-triggered entrance. Reverses gracefully when scrolling back up
 * because it re-observes the viewport (once defaults to false).
 *
 * variants: 'up' | 'fade' | 'scale' | 'mask'
 */
export function Reveal({
  children,
  as = 'div',
  variant = 'up',
  delay = 0,
  duration = 0.7,
  once = false,
  amount = 0.3,
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion()
  const wrapRef = useRef(null)
  // The mask inner starts translated fully below its clipped wrapper, so observe
  // the wrapper instead — the translated element can't reach the IO threshold.
  const inView = useInView(wrapRef, { once, amount })
  const Tag = motion[as] || motion.div

  if (reduce) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  if (variant === 'mask') {
    return (
      <div ref={wrapRef} className={`${styles.maskWrap} ${className}`}>
        <Tag
          className={styles.maskInner}
          initial={false}
          animate={{ y: inView ? '0%' : '110%' }}
          transition={{ duration: duration + 0.2, delay, ease: EASE }}
          {...rest}
        >
          {children}
        </Tag>
      </div>
    )
  }

  const from =
    variant === 'fade'
      ? { opacity: 0 }
      : variant === 'scale'
        ? { opacity: 0, scale: 0.96 }
        : { opacity: 0, y: 28 }

  return (
    <Tag
      className={className}
      initial={from}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
