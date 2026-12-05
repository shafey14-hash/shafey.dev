import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import { ExternalLink, Github, Smartphone, Terminal, AlertCircle, ArrowDown } from 'lucide-react'
import { PROJECTS } from '../config'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { Reveal } from './ui/Reveal'
import styles from './Projects.module.css'

/* ------------------------------------------------------------------ */
/* Mockups (preserved from the original design)                       */
/* ------------------------------------------------------------------ */

function BrowserMockup({ url, children }) {
  return (
    <div className={styles.browserFrame}>
      <div className={styles.browserBar}>
        <div className={styles.browserDots} aria-hidden="true">
          <span style={{ background: '#ff5f56' }} />
          <span style={{ background: '#ffbd2e' }} />
          <span style={{ background: '#27c93f' }} />
        </div>
        <div className={styles.browserUrl}>
          <span>{url}</span>
        </div>
      </div>
      <div className={styles.browserScreen}>{children}</div>
    </div>
  )
}

function PhoneMockup({ children }) {
  return (
    <div className={styles.phoneMockup}>
      <div className={styles.phoneCameraArea}>
        <div className={styles.phoneCameraIsland} />
      </div>
      <div className={styles.phoneScreen}>{children}</div>
      <div className={styles.phoneHomeBar} />
    </div>
  )
}

function EcommerceVisual({ project }) {
  return (
    <div className={styles.tiltCard} style={{ '--accent': project.accent }}>
      <BrowserMockup url="sa-parties.vercel.app">
        <div className={styles.saMockContent}>
          <div className={styles.mockHeader}>
            <div className={styles.mockLogo}>SA PARTIES</div>
            <div className={styles.mockNav}>
              <span>Catalog</span>
              <span>Orders</span>
              <span>Cart</span>
            </div>
          </div>
          <div className={styles.mockHeroStrip}>
            <span>Celebration &amp; Party Supplies Store</span>
          </div>
          <div className={styles.mockProducts}>
            {['Birthday', 'Events', 'Balloons', 'Decor', 'Gifts', 'Party'].map((p) => (
              <div key={p} className={styles.mockProduct}>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </BrowserMockup>
    </div>
  )
}

function RestaurantVisual({ project }) {
  return (
    <div className={styles.dualMockup}>
      <div className={styles.browserWrap} style={{ '--accent': project.accent }}>
        <BrowserMockup url="little-chef-pizza.vercel.app">
          <div className={styles.pizzaMockContent}>
            <div className={styles.mockHeader} style={{ background: '#1a0a00' }}>
              <div className={styles.mockLogo} style={{ color: '#e8572a' }}>
                LITTLE CHEF PIZZA
              </div>
            </div>
            <div className={styles.mockHeroStrip} style={{ background: '#e8572a', color: '#fff' }}>
              <span>Order Online · Gujrat, Pakistan</span>
            </div>
            <div className={styles.mockProducts}>
              {['Margherita', 'Spicy', 'Cheese', 'BBQ'].map((p) => (
                <div key={p} className={`${styles.mockProduct} ${styles.pizzaItem}`}>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </BrowserMockup>
      </div>

      <div className={styles.phoneWrap}>
        <div className={styles.appBadge}>
          <Smartphone size={12} />
          WEBSITE + MOBILE APP
        </div>
        <PhoneMockup>
          <div className={styles.appMock}>
            <div className={styles.appHeader}>
              <span>Little Chef</span>
              <span style={{ fontSize: 10, color: '#e8572a' }}>Gujrat</span>
            </div>
            <div className={styles.appMenuSection}>
              <div className={styles.appSectionLabel}>MENU</div>
              {['Margherita', 'BBQ Chicken', 'Spicy Blast'].map((item) => (
                <div key={item} className={styles.appMenuItem}>
                  {item}
                </div>
              ))}
            </div>
            <div className={styles.appOrderBtn}>Order Now →</div>
          </div>
        </PhoneMockup>
      </div>
    </div>
  )
}

function IdeVisual({ project }) {
  return (
    <div className={`${styles.tiltCard} ${styles.ideCard}`} style={{ '--accent': project.accent }}>
      <div className={styles.ideEditor}>
        <div className={styles.ideTitleBar}>
          <div className={styles.browserDots} aria-hidden="true">
            <span style={{ background: '#ff5f56' }} />
            <span style={{ background: '#ffbd2e' }} />
            <span style={{ background: '#27c93f' }} />
          </div>
          <span className={styles.ideName}>
            <Terminal size={12} /> py-terminal
          </span>
          <span className={styles.ideLang}>Python / C++</span>
        </div>

        <div className={styles.ideContent}>
          <div className={styles.ideLines} aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
          <div className={styles.ideCode}>
            <div className={styles.codeLine}>
              <span className={styles.cKw}>import</span>
              <span className={styles.cNm}> gemini</span>
              <span className={styles.cTxt}> as ai</span>
            </div>
            <div className={styles.codeLine}>&nbsp;</div>
            <div className={styles.codeLine}>
              <span className={styles.cKw}>def</span>
              <span className={styles.cFn}> solve_problem</span>
              <span className={styles.cTxt}>(prompt):</span>
            </div>
            <div className={styles.codeLine}>
              <span className={styles.cTxt}>    </span>
              <span className={styles.cKw}>return</span>
              <span className={styles.cNm}> ai</span>
              <span className={styles.cTxt}>.generate(prompt=prompt)</span>
            </div>
            <div className={styles.codeLine}>&nbsp;</div>
            <div className={styles.codeLine}>
              <span className={styles.cCmt}># AI-assisted coding workflow</span>
            </div>
            <div className={styles.codeLine}>
              <span className={styles.cNm}>result</span>
              <span className={styles.cTxt}> = solve_problem(</span>
              <span className={styles.cStr}>&quot;Optimize loop&quot;</span>
              <span className={styles.cTxt}>)</span>
            </div>
          </div>
        </div>

        <div className={styles.ideTerminal}>
          <div className={styles.termTitle}>
            <Terminal size={10} /> terminal
          </div>
          <div className={styles.termOutput}>
            <span className={styles.termPrompt}>$</span> python main.py
            <br />
            <span style={{ color: '#4ade80' }}>Execution complete ✓</span>
            <br />
            <span style={{ color: '#5b8def' }}>Gemini AI Assistant: Ready</span>
          </div>
        </div>

        <div className={styles.aiPanel}>
          <div className={styles.aiPanelHeader}>
            <span className={styles.aiDot} />
            Gemini AI Agent
          </div>
          <div className={styles.aiMsg}>
            <span>Contextual code assistance &amp; debugging in the browser.</span>
          </div>
          <div className={styles.aiBadge}>UNDER DEVELOPMENT</div>
        </div>
      </div>
    </div>
  )
}

function ProjectVisual({ project }) {
  if (project.type === 'ecommerce') return <EcommerceVisual project={project} />
  if (project.type === 'restaurant') return <RestaurantVisual project={project} />
  if (project.type === 'ide') return <IdeVisual project={project} />
  return null
}

/* ------------------------------------------------------------------ */
/* Shared project content                                             */
/* ------------------------------------------------------------------ */

function ProjectDetails({ project }) {
  return (
    <>
      <div className={styles.infoTop}>
        <span className={styles.projectNum}>{project.id}</span>
        <span className={styles.projectCategory}>{project.category}</span>
      </div>

      <h3 className={styles.projectTitle}>{project.title}</h3>

      {project.hasApp && (
        <div className={styles.appHighlight}>
          <Smartphone size={14} />
          Website + Mobile Application
        </div>
      )}

      {project.status === 'development' && (
        <div className={styles.devBadge}>
          <div className={styles.devDot} />
          Under Development
        </div>
      )}

      <p className={styles.projectDesc}>{project.description}</p>

      <div className={styles.caseGrid}>
        <div className={styles.caseBlock}>
          <span className={styles.caseLabel}>Business Problem</span>
          <p className={styles.caseText}>{project.problem}</p>
        </div>
        <div className={styles.caseBlock}>
          <span className={styles.caseLabel}>Solution</span>
          <p className={styles.caseText}>{project.solution}</p>
        </div>
      </div>

      <ul className={styles.highlights}>
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className={styles.techTags}>
        {project.tech.map((t) => (
          <span key={t} className={styles.tag}>
            {t}
          </span>
        ))}
      </div>

      <div className={styles.ctaRow}>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.projectCta}
          >
            <ExternalLink size={14} />
            {project.cta || 'Live Demo'}
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubCta}
          >
            <Github size={14} />
            View Code
          </a>
        )}
      </div>

      {project.status === 'development' && (
        <div className={styles.devNote}>
          <AlertCircle size={13} />
          Currently in active development — preview reflects implemented capabilities.
        </div>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Desktop: one native-scroll pinned focus-frame slider               */
/* ------------------------------------------------------------------ */

function ProjectSlide({ project, index, pos, active }) {
  const distance = useTransform(pos, (p) => p - index)

  // Fade-through hand-off rather than a cross-dissolve: the outgoing card
  // finishes fading as the incoming one starts, so two dense text cards never
  // read on top of each other. A hair of overlap keeps the swap from blinking.
  const opacity = useTransform(distance, (d) => {
    const t = d >= 0 ? (0.5 - d) / 0.16 : (d + 0.52) / 0.16
    return Math.min(1, Math.max(0, t))
  })
  const y = useTransform(distance, [-1, 0, 1], ['2.6vh', '0vh', '-2.2vh'])
  const scale = useTransform(
    distance,
    [-0.64, -0.36, 0, 0.36, 0.64],
    [0.955, 0.982, 1, 0.982, 0.955]
  )
  const zIndex = useTransform(distance, (d) => Math.round(20 - d * 10))
  const visualY = useTransform(distance, [-1, 0, 1], ['2.2%', '0%', '-1.8%'])
  const infoY = useTransform(distance, [-1, 0, 1], ['-1.4%', '0%', '1.2%'])

  return (
    <div
      className={`${styles.slide} ${active ? styles.slideActive : ''}`}
      inert={!active ? '' : undefined}
    >
      <motion.div
        className={`${styles.slideInner} ${index % 2 === 1 ? styles.reversed : ''}`}
        style={{ y, scale, opacity, zIndex, '--accent': project.accent }}
      >
        <motion.div className={styles.info} style={{ y: infoY }}>
          <ProjectDetails project={project} />
        </motion.div>

        <motion.div className={styles.visual} style={{ y: visualY }}>
          <div className={styles.visualFrame} aria-hidden="true">
            <div className={styles.visualInner}>
              <ProjectVisual project={project} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function ProjectsPinned() {
  const pinWrap = useRef(null)
  const [active, setActive] = useState(0)

  const { scrollYProgress } = useScroll({
    target: pinWrap,
    offset: ['start start', 'end end'],
  })

  const pos = useTransform(scrollYProgress, [0, 1], [0, PROJECTS.length - 1])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])

  // Section entrance: header rises in as the pinned stage scrolls into view.
  const { scrollYProgress: arrival } = useScroll({
    target: pinWrap,
    offset: ['start end', 'start start'],
  })
  const headerY = useTransform(arrival, [0.55, 0.8], [24, 0])
  const headerOpacity = useTransform(arrival, [0.55, 0.8], [0, 1])

  useMotionValueEvent(pos, 'change', (v) => {
    const idx = Math.round(v)
    setActive((prev) => (prev === idx ? prev : idx))
  })

  const total = String(PROJECTS.length).padStart(2, '0')
  const activeLabel = String(active + 1).padStart(2, '0')

  return (
    <section id="projects" className={styles.projects} aria-label="Featured projects">
      <div
        ref={pinWrap}
        className={styles.pinWrap}
        style={{ '--slides': PROJECTS.length }}
      >
        <div className={styles.stage}>
          <div className={styles.stageInner}>
            <motion.div
              className={styles.headerRow}
              style={{ y: headerY, opacity: headerOpacity }}
            >
              <div className={styles.headerMain}>
                <div className={`section-label ${styles.headingLabel}`}>Featured Projects</div>
                <h2 className={`section-title ${styles.heading}`}>Selected Works.</h2>
              </div>
              <div className={styles.headerMeta}>
                <div className={styles.counter} aria-hidden="true">
                  <span className={styles.counterActive}>{activeLabel}</span>
                  <span className={styles.counterTotal}>/ {total}</span>
                </div>
                <p className={styles.subtitle}>
                  Scroll to move through the work — each project steps into focus.
                </p>
              </div>
            </motion.div>

            <div className={styles.viewport}>
              {PROJECTS.map((project, i) => (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={i}
                  pos={pos}
                  active={i === active}
                />
              ))}
            </div>

            <div className={styles.stageFoot}>
              <div className={styles.rail} aria-hidden="true">
                {PROJECTS.map((p, i) => (
                  <div
                    key={p.id}
                    className={`${styles.railItem} ${i === active ? styles.railActive : ''}`}
                  >
                    <span className={styles.railNum}>{p.id}</span>
                    <span className={styles.railLine} />
                  </div>
                ))}
              </div>

              <motion.div className={styles.hint} style={{ opacity: hintOpacity }} aria-hidden="true">
                <span>Scroll</span>
                <ArrowDown size={12} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile / reduced-motion: native flowing presentation               */
/* ------------------------------------------------------------------ */

function ProjectsStatic() {
  return (
    <section id="projects" className={`section ${styles.projectsStatic}`} aria-label="Featured projects">
      <div className="container">
        <div className={styles.staticHeader}>
          <Reveal variant="mask">
            <div className="section-label">Featured Projects</div>
          </Reveal>
          <Reveal variant="mask" delay={0.05}>
            <h2 className="section-title">Selected Works.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={styles.subtitle}>
              Real-world applications built to solve practical business and user challenges.
            </p>
          </Reveal>
        </div>

        <div className={styles.list}>
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.id}
              as="article"
              className={styles.listItem}
              delay={i * 0.05}
              amount={0.12}
              style={{ '--accent': project.accent }}
            >
              <div className={styles.listInfo}>
                <ProjectDetails project={project} />
              </div>
              <div className={styles.listVisual} aria-hidden="true">
                <ProjectVisual project={project} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Projects() {
  const reduce = useReducedMotion()
  const isCompact = useMediaQuery('(max-width: 900px), (max-height: 580px)')

  if (reduce || isCompact) return <ProjectsStatic />
  return <ProjectsPinned />
}
