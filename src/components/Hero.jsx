import { Suspense, lazy, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { PERSONAL, HERO } from '../config'
import { useMediaQuery } from '../hooks/useMediaQuery'
import styles from './Hero.module.css'

const HeroScene = lazy(() => import('./HeroScene'))

const EASE = [0.16, 1, 0.3, 1]

const HEADLINE = [
  { text: 'Turning' },
  { text: 'Ideas' },
  { text: 'Into' },
  { text: 'Powerful', accent: true },
  { text: 'Digital' },
  { text: 'Products.' },
]

const contentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.085, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

const headingVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.02 } },
}

const wordVariants = {
  hidden: { y: '115%' },
  visible: { y: '0%', transition: { duration: 0.95, ease: EASE } },
}

export default function Hero({ introDone = true }) {
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const isMobile = useMediaQuery('(max-width: 768px)')
  const parallax = !reduce && !isMobile

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Layered depth: content lifts and fades faster than the 3D backdrop.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -110])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65, 1], [1, 0.5, 0])
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className={styles.hero} ref={heroRef}>
      <motion.div
        className={styles.canvas}
        aria-hidden="true"
        style={parallax ? { y: canvasY, scale: canvasScale } : undefined}
      >
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </motion.div>

      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />

      <motion.div
        className={styles.contentWrap}
        style={parallax ? { y: contentY, opacity: contentOpacity } : undefined}
      >
        <motion.div
          className={styles.content}
          variants={contentVariants}
          initial="hidden"
          animate={introDone ? 'visible' : 'hidden'}
        >
          <div className={styles.left}>
            <motion.div className={styles.badge} variants={itemVariants}>
              <span className={styles.badgeDot} />
              {HERO.badge}
            </motion.div>

            <motion.h1 className={styles.heading} variants={headingVariants}>
              {HEADLINE.map((word, i) => (
                <span key={word.text} className={styles.wmask}>
                  <motion.span className={styles.w} variants={wordVariants}>
                    {word.accent ? (
                      <em className={styles.italic}>{word.text}</em>
                    ) : (
                      word.text
                    )}
                  </motion.span>
                  {i < HEADLINE.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </motion.h1>

            <motion.div className={styles.name} variants={itemVariants}>
              <span className={styles.nameText}>{PERSONAL.name.toUpperCase()}</span>
              <span className={styles.nameSep}>·</span>
              <span className={styles.nameRole}>{PERSONAL.role}</span>
            </motion.div>

            <motion.p className={styles.description} variants={itemVariants}>
              {HERO.subheadline}
            </motion.p>

            <motion.div className={styles.ctas} variants={itemVariants}>
              <button
                type="button"
                className={styles.ctaPrimary}
                onClick={() => handleScroll('contact')}
              >
                {HERO.primaryCta}
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                className={styles.ctaOutline}
                onClick={() => handleScroll('projects')}
              >
                {HERO.secondaryCta}
                <ArrowDown size={15} />
              </button>
            </motion.div>

            <motion.div className={styles.socials} variants={itemVariants}>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Shafey Ali on GitHub"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <span className={styles.socialDivider} />
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Shafey Ali on LinkedIn"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <span className={styles.socialDivider} />
              <button
                type="button"
                className={styles.auditTextLink}
                onClick={() => handleScroll('audit')}
              >
                Free Website Audit →
              </button>
            </motion.div>
          </div>

          <motion.div className={styles.meta} variants={itemVariants}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Focus</span>
              <span className={styles.metaValue}>Web &amp; SaaS</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Specialty</span>
              <span className={styles.metaValue}>AI Solutions</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Work</span>
              <span className={styles.metaValue}>Remote</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
