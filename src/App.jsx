import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { education, experience, filters, languages, process, profile, projects, services, stack } from './data.js'

const NeuralScene = lazy(() => import('./NeuralScene.jsx'))

// Si el navegador no tiene WebGL, se muestra la red en 2D en su lugar.
class SafeBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

/* Inclinación 3D que sigue al cursor (solo con mouse; en táctil queda quieta). */
function Tilt({ children, max = 8, className, glare = false }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 180, damping: 18 })
  const sry = useSpring(ry, { stiffness: 180, damping: 18 })
  const bg = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.35), transparent 55%)`)
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const leave = () => { rx.set(0); ry.set(0) }
  return (
    <motion.div
      className={`tilt ${className || ''}`}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
    >
      {children}
      {glare && <motion.span className="glare" style={{ background: bg }} aria-hidden="true" />}
    </motion.div>
  )
}

const ease = [0.22, 1, 0.36, 1]
const asset = (f) => `${import.meta.env.BASE_URL}brand/${f}`

/* Red de nodos tomada del fondo de portada de la marca (coordenadas del original). */
const netNodes = [
  [25, 212, 3], [100, 80, 5], [270, 23, 4], [440, 156, 6], [175, 288, 4], [365, 345, 7], [516, 477, 5], [289, 534, 4],
]
const netEdges = [[1, 2], [2, 3], [1, 0], [0, 4], [1, 4], [2, 4], [4, 5], [5, 3], [3, 6], [5, 6], [5, 7], [7, 6]]

function Constellation({ className }) {
  return (
    <svg className={`constellation ${className || ''}`} viewBox="0 0 540 560" aria-hidden="true">
      {netEdges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={netNodes[a][0]} y1={netNodes[a][1]} x2={netNodes[b][0]} y2={netNodes[b][1]}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.4 + i * 0.09, ease }}
        />
      ))}
      {netNodes.map(([x, y, r], i) => (
        <motion.circle
          key={i}
          cx={x} cy={y} r={r}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: [0.55, 1, 0.55] }}
          transition={{
            scale: { duration: 0.5, delay: 0.3 + i * 0.1, ease },
            opacity: { duration: 3.2, delay: 1.2 + i * 0.35, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------------ utilidades */

// Aparece al entrar en pantalla, desde un estado ya visible (nunca opacidad 0).
function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0.35, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </M>
  )
}

function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(to)
  useEffect(() => {
    if (!inView || reduce || to === 0) return
    const controls = animate(0, to, {
      duration: 1.4,
      ease,
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])
  return <span ref={ref}>{value}</span>
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

/* ------------------------------------------------------------------ navegación */

const sections = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proceso', label: 'Cómo trabajo' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'sobre-mi', label: 'Sobre mí' },
]
const sectionIds = ['inicio', ...sections.map((s) => s.id), 'contacto']

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

function Nav() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => scrollY.on('change', (y) => setScrolled(y > 24)), [scrollY])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a href="#inicio" className="brand" aria-label="Camila Beleño, ir al inicio">
          <img className="logo logo-color" src={asset('cb-logo-horizontal.svg')} alt="" width="640" height="160" />
          <img className="logo logo-white" src={asset('cb-logo-horizontal-blanco.svg')} alt="" width="640" height="160" />
        </a>
        <LayoutGroup id="nav">
          <nav aria-label="Secciones" className="nav-links">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'is-active' : ''}>
                {active === s.id && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                )}
                <span className="nav-label">{s.label}</span>
              </a>
            ))}
          </nav>
        </LayoutGroup>
        <motion.a href="#contacto" className="btn btn-solid nav-cta" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
          Hablemos
        </motion.a>
        <button
          id="menu-toggle"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          <motion.span className="bar" animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
          <motion.span className="bar" animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            className="menu-mobile"
            aria-label="Secciones"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="wrap">
              {[...sections, { id: 'contacto', label: 'Contacto' }].map((s, i) => (
                <motion.a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i + 0.1, ease }}
                >
                  <span className="mono">0{i + 1}</span> {s.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ------------------------------------------------------------------ hero */

const slipRows = [
  { item: 'Producto A · presentación X2', check: '2 / 2' },
  { item: 'Producto B · combo', check: '1 / 1' },
  { item: 'Peso en báscula', check: '1,24 kg' },
  { item: 'Foto analizada', check: 'coincide' },
]

function PackingSlip() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? slipRows.length : 0)
  const [box, setBox] = useState(42)

  useEffect(() => {
    if (reduce) return setStep(slipRows.length)
    if (step >= slipRows.length) return
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 900 : 520)
    return () => clearTimeout(t)
  }, [step, reduce])

  const done = step >= slipRows.length
  const replay = () => {
    setBox((b) => b + 1)
    setStep(reduce ? slipRows.length : 0)
  }

  return (
    <motion.figure
      className="slip"
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease }}
      aria-label="Demostración: verificación de una caja en PackCheck"
    >
      <div className="slip-head">
        <div>
          <span className="mono">PackCheck · guía</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b
              key={box}
              className="slip-box"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
            >
              Caja {String(box).padStart(4, '0')}
            </motion.b>
          </AnimatePresence>
        </div>
        <span className="mono slip-meta">Mesa 2<br />Corte 14:00</span>
      </div>

      <ol className="slip-rows">
        {slipRows.map((r, i) => {
          const checked = step > i
          const scanning = step === i && !reduce
          return (
            <li key={r.item} className={checked ? 'is-checked' : ''}>
              {scanning && <motion.span layoutId="scan" className="scan" transition={{ duration: 0.4, ease }} />}
              <span className="slip-item">{r.item}</span>
              <span className="slip-check">
                <span className="tnum">{r.check}</span>
                <motion.svg viewBox="0 0 20 20" className="tick" aria-hidden="true">
                  <motion.path
                    d="M4 10.5l4 4 8-9"
                    fill="none"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={false}
                    animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                    transition={{ duration: 0.35, ease }}
                  />
                </motion.svg>
              </span>
            </li>
          )
        })}
      </ol>

      <div className="slip-foot">
        <button id="slip-replay" className="link-btn" onClick={replay} disabled={!done}>
          Verificar otra caja ↻
        </button>
        <AnimatePresence>
          {done && (
            <motion.span
              key={`stamp-${box}`}
              className="stamp"
              initial={{ scale: 1.8, opacity: 0, rotate: -12 }}
              animate={{ scale: 1, opacity: 1, rotate: -5 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 16 }}
            >
              Empacada
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.figure>
  )
}

const headline = ['Software', 'que', 'cuida', 'lo', 'que', 'sale', 'de', 'la', 'bodega.']

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const ySlip = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section id="inicio" className="hero" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <span className="watermark">CB</span>
        <SafeBoundary fallback={<Constellation className="hero-net" />}>
          <Suspense fallback={<Constellation className="hero-net" />}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
              <NeuralScene className="hero-3d" />
            </motion.div>
          </Suspense>
        </SafeBoundary>
      </div>
      <div className="wrap hero-grid">
        <div>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="dot" aria-hidden="true" /> AI · Data · Systems · {profile.location}
          </motion.p>
          <h1 className="hero-title" aria-label={headline.join(' ')}>
            {headline.map((w, i) => (
              <span className="word-mask" key={i} aria-hidden="true">
                <motion.span
                  className={`word ${w === 'cuida' ? 'word-mark' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.055, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
          >
            Soy {profile.fullName}. Convierto procesos operativos y administrativos que consumen tiempo en
            sistemas a la medida, con visión artificial, agentes de IA, CRMs y automatizaciones, para que los
            equipos dediquen sus horas a lo que de verdad aporta valor.
          </motion.p>
          <motion.div
            className="cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
          >
            <motion.a href="#proyectos" className="btn btn-solid" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              Ver casos de estudio <span aria-hidden="true">→</span>
            </motion.a>
            <motion.a href="#contacto" className="btn btn-ghost" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              Contarme tu proyecto
            </motion.a>
          </motion.div>
          <motion.dl
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
          >
            <div><dt>Guías verificadas</dt><dd className="tnum">77/77</dd></div>
            <div><dt>Errores aprobados</dt><dd className="tnum">0</dd></div>
            <div><dt>Pruebas automáticas</dt><dd className="tnum">45</dd></div>
          </motion.dl>
        </div>
        <motion.div style={{ y: ySlip }} className="hero-visual">
          <Tilt max={9} glare className="slip-tilt"><PackingSlip /></Tilt>
        </motion.div>
      </div>
      <Marquee />
    </section>
  )
}

function Marquee() {
  const words = ['Agentes de voz', 'RAG', 'CRM', 'Visión artificial', 'Sistemas web', 'Tableros de datos', 'Automatización', 'Despliegue en la nube']
  const reduce = useReducedMotion()
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div
        className="marquee-track"
        animate={reduce ? {} : { x: ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {row.map((w, i) => (
          <span key={i}>{w}<i>✦</i></span>
        ))}
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ proyectos */

function Shot({ shot, big, onOpen }) {
  const { label, src, alt } = typeof shot === 'string' ? { label: shot } : shot
  return (
    <Tilt max={5} glare className={`shot-wrap ${big ? 'shot-big' : ''}`}>
      <figure className="shot">
        <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>{label}</span></div>
        {src ? (
          <button className="shot-open" onClick={onOpen} aria-label={`Ampliar: ${label}`}>
            <img className="shot-img" src={src} alt={alt || label} loading="lazy" />
            <span className="shot-zoom" aria-hidden="true">Ampliar ⤢</span>
          </button>
        ) : (
          <div className="shot-body">
            <span className="mono">Captura pendiente</span>
            <span>{label}</span>
          </div>
        )}
      </figure>
    </Tilt>
  )
}

function Lightbox({ images, index, onClose, onMove }) {
  const img = images[index]
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, onMove])
  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.figure
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={img.label}
        initial={{ scale: 0.92, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <span className="mono">{index + 1} / {images.length} · {img.label}</span>
          <button id="close-lightbox" className="link-btn modal-close" onClick={onClose} autoFocus>Cerrar ✕</button>
        </div>
        <div className="lightbox-stage">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={img.src}
              src={img.src}
              alt={img.alt || img.label}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25, ease }}
            />
          </AnimatePresence>
        </div>
        {images.length > 1 && (
          <div className="lightbox-nav">
            <button id="lightbox-prev" className="btn btn-ghost-dark" onClick={() => onMove(-1)}>← Anterior</button>
            <button id="lightbox-next" className="btn btn-ghost-dark" onClick={() => onMove(1)}>Siguiente →</button>
          </div>
        )}
      </motion.figure>
    </motion.div>
  )
}

/* Recorrido del sistema: pasos con un pulso que viaja de principio a fin. */
function Pipeline({ steps }) {
  const reduce = useReducedMotion()
  return (
    <div className="pipeline" aria-label="Cómo funciona" style={{ "--n": steps.length }}>
      <div className="pipeline-line" aria-hidden="true">
        {!reduce && (
          <motion.span
            className="pipeline-pulse"
            animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.1, 0.9, 1] }}
          />
        )}
      </div>
      <ol>
        {steps.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0.3, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.12, duration: 0.5, ease }}
          >
            <span className="pipeline-dot" aria-hidden="true">{i + 1}</span>
            <span className="pipeline-label">{s}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function VideoModal({ project, onClose }) {
  const v = project.video
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={`Video de ${project.name}`}
        initial={{ scale: 0.9, rotateX: 18, y: 40 }}
        animate={{ scale: 1, rotateX: 0, y: 0 }}
        exit={{ scale: 0.94, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        style={{ transformPerspective: 1200 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <span className="mono">{project.name} · demostración</span>
          <button id="close-video" className="link-btn modal-close" onClick={onClose} autoFocus>Cerrar ✕</button>
        </div>
        <div className="modal-media">
          {v.youtube ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`}
              title={`Video de ${project.name}`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={v.src} poster={v.poster} controls autoPlay playsInline />
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function Metric({ m }) {
  return (
    <div className="metric">
      <b className="tnum">
        {m.text ? m.text : <><CountUp to={m.value} />{m.of != null && <span className="of"> / {m.of}</span>}</>}
      </b>
      <span>{m.label}</span>
    </div>
  )
}

function CaseStudy({ p, onOpenImage, offset }) {
  return (
    <motion.div
      className="case"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.5, ease }}
    >
      <div className="case-inner">
        <div>
          <h4 className="mono">El problema</h4>
          <p>{p.caseStudy.problem}</p>
          <h4 className="mono">Mi rol</h4>
          <p>{p.caseStudy.role}</p>
        </div>
        <div>
          <h4 className="mono">La solución</h4>
          <ol className="case-list">
            {p.caseStudy.solution.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.06, ease }}
              >
                {s}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
      {p.gallery?.length > 0 && (
        <div className="case-gallery">
          <h4 className="mono">Más capturas</h4>
          <div className="case-gallery-grid">
            {p.gallery.map((g, i) => (
              <button key={g.src} className="thumb" onClick={() => onOpenImage(offset + i)} aria-label={`Ampliar: ${g.label}`}>
                <img src={g.src} alt={g.alt || g.label} loading="lazy" />
                <span>{g.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

function ComingSoon() {
  const items = ['El problema', 'La solución', 'Capturas', 'Resultados']
  return (
    <ul className="coming" aria-label="Lo que tendrá este caso">
      {items.map((it, i) => (
        <motion.li
          key={it}
          initial={{ opacity: 0.3, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, ease }}
        >
          <span className="coming-dot" aria-hidden="true" /> {it}
        </motion.li>
      ))}
    </ul>
  )
}

/* Ilustración de un analizador de espectro: ruido, portadoras y picos que cruzan el umbral. */
function SpectrumViz() {
  const ref = useRef(null)
  const lineRef = useRef(null)
  const fillRef = useRef(null)
  const peakRef = useRef(null)
  const inView = useInView(ref, { margin: '-40px' })
  const reduce = useReducedMotion()
  const [alert, setAlert] = useState(null)
  const W = 600, top = 18, bottom = 232
  const yOf = (v) => bottom - (bottom - top) * v
  const TH = 0.8

  useEffect(() => {
    const N = 200
    const carriers = [[0.16, 0.5], [0.37, 0.68], [0.58, 0.42], [0.79, 0.6]]
    let t = 0, raf, spike = null, last = -9
    const draw = () => {
      t += 1 / 60
      if (!spike && Math.random() < 0.014) spike = { x: 0.05 + Math.random() * 0.9, life: 1 }
      let maxV = 0, maxX = 0
      const pts = []
      for (let i = 0; i < N; i++) {
        const x = i / (N - 1)
        let v = 0.1 + Math.random() * 0.07
        for (const [c, a] of carriers) v += a * (0.86 + 0.14 * Math.sin(t * 1.6 + c * 12)) * Math.exp(-((x - c) ** 2) / 0.00022)
        if (spike) v += 0.9 * spike.life * Math.exp(-((x - spike.x) ** 2) / 0.00007)
        v = Math.min(v, 0.97)
        if (v > maxV) { maxV = v; maxX = x }
        pts.push(`${(x * W).toFixed(1)} ${yOf(v).toFixed(1)}`)
      }
      if (spike) { spike.life -= 0.011; if (spike.life <= 0) spike = null }
      const d = 'M' + pts.join(' L')
      lineRef.current?.setAttribute('d', d)
      fillRef.current?.setAttribute('d', `${d} L${W} ${bottom} L0 ${bottom} Z`)
      if (peakRef.current) {
        peakRef.current.setAttribute('transform', `translate(${(maxX * W).toFixed(1)} ${yOf(maxV).toFixed(1)})`)
        peakRef.current.style.opacity = maxV > TH ? 1 : 0
      }
      if (maxV > TH && t - last > 1.2) {
        last = t
        setAlert({ id: Math.round(t * 100), f: (0.4 + maxX * 5.6).toFixed(2), p: 1 + Math.floor(maxX * 7.99) })
      }
    }
    draw()
    if (reduce || !inView) return
    const loop = () => { draw(); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce])

  return (
    <div className="spectrum" ref={ref}>
      <div className="spectrum-head">
        <span className="spectrum-live"><span className="dot" aria-hidden="true" /> Monitoreo en vivo</span>
        <span className="mono">Ilustración</span>
      </div>
      <svg className="spectrum-svg" viewBox={`0 0 ${W} 250`} role="img" aria-label="Ilustración de un espectro con picos que superan el umbral">
        <defs>
          <linearGradient id="spec-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8a1d9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#b8a1d9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.2, 0.4, 0.6].map((g) => <line key={g} x1="0" x2={W} y1={yOf(g)} y2={yOf(g)} className="spec-grid" />)}
        <line x1="0" x2={W} y1={yOf(TH)} y2={yOf(TH)} className="spec-threshold" />
        <text x={W - 6} y={yOf(TH) - 6} textAnchor="end" className="spec-label">Umbral</text>
        <path ref={fillRef} fill="url(#spec-grad)" />
        <path ref={lineRef} className="spec-line" />
        <g ref={peakRef} style={{ opacity: 0 }}>
          <circle r="12" className="spec-ring" />
          <circle r="5" className="spec-peak" />
        </g>
        <text x="4" y="246" className="spec-label">Frecuencia →</text>
      </svg>
      <div className="spectrum-foot">
        <div className="spectrum-points" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={alert && alert.p === i + 1 ? 'is-hot' : ''}>P{i + 1}</span>
          ))}
        </div>
        <div className="spectrum-alert-slot" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {alert && (
              <motion.span
                key={alert.id}
                className="spectrum-alert"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease }}
              >
                Pico sobre el umbral · {alert.f} GHz · punto P{alert.p}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ p }) {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const images = [...(p.shots || []).filter((s) => s.src), ...(p.gallery || [])]
  const shotsWithSrc = (p.shots || []).filter((s) => s.src).length
  const openShot = (shot) => setLightbox(images.findIndex((im) => im.src === shot.src))
  const move = (dir) => setLightbox((i) => (i + dir + images.length) % images.length)

  if (p.pending) {
    return (
      <motion.article layout className="project project-pending" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.45, ease }}>
        <div className="project-top">
          <span className="project-index mono">{p.index}</span>
          <span className={`status status-${p.status.tone}`}>{p.status.label}</span>
        </div>
        <div className="pending-grid">
          <div>
            <h3 className="project-name">{p.name}</h3>
            <p className="project-tagline">{p.tagline}</p>
            <p className="muted">{p.summary}</p>
          </div>
          {p.sketch === 'flow' ? <FlowSketch /> : <ComingSoon />}
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      layout
      className="project"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease }}
    >
      <div className="project-top">
        <span className="project-index mono">{p.index}</span>
        <span className={`status status-${p.status.tone}`}>{p.status.label}</span>
      </div>
      <div className="project-grid">
        <div className="project-copy">
          <h3 className="project-name">{p.name}</h3>
          <p className="project-tagline">{p.tagline}</p>
          <p className="muted">{p.summary}</p>
          {p.flow && <Pipeline steps={p.flow} />}
          <div className={`metrics metrics-${p.metrics.length}`}>
            {p.metrics.map((m, i) => <Metric key={i} m={m} />)}
          </div>
          <ul className="chips" aria-label="Tecnologías">
            {p.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <div className="project-actions">
            <motion.button
              id={`case-${p.id}`}
              className="btn btn-solid"
              aria-expanded={open}
              aria-controls={`case-panel-${p.id}`}
              onClick={() => setOpen((o) => !o)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {open ? 'Cerrar caso' : 'Ver caso completo'}
              <motion.span aria-hidden="true" animate={{ rotate: open ? 45 : 0 }} className="plus">+</motion.span>
            </motion.button>
            {p.video && (
              <motion.button id={`video-${p.id}`} className="btn btn-ghost" onClick={() => setPlaying(true)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <span className="play" aria-hidden="true">▶</span> Ver video
              </motion.button>
            )}
            {p.links.map((l) => (
              <a key={l.href} href={l.href} className="text-link" target="_blank" rel="noreferrer">{l.label} ↗</a>
            ))}
          </div>
          {p.note && <p className="note mono">{p.note}</p>}
        </div>
        <div className={p.visual ? 'project-visual' : 'shots'}>
          {p.visual === 'spectrum' && <SpectrumViz />}
          {(p.shots || []).map((sh, i) => (
            <Shot key={sh.label} shot={sh} big={i === 0} onOpen={() => openShot(sh)} />
          ))}
        </div>
      </div>
      <div id={`case-panel-${p.id}`}>
        <AnimatePresence initial={false}>{open && <CaseStudy p={p} onOpenImage={setLightbox} offset={shotsWithSrc} />}</AnimatePresence>
      </div>
      <AnimatePresence>{playing && <VideoModal project={p} onClose={() => setPlaying(false)} />}</AnimatePresence>
      <AnimatePresence>
        {lightbox != null && images[lightbox] && (
          <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onMove={move} />
        )}
      </AnimatePresence>
    </motion.article>
  )
}

function FlowSketch() {
  const nodes = ['Disparador', 'Procesar', 'Decidir', 'Notificar']
  return (
    <div className="flow" aria-hidden="true">
      {nodes.map((n, i) => (
        <div key={n} className="flow-step">
          <motion.span
            className="flow-node"
            initial={{ opacity: 0.3, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i, ease }}
          >
            {n}
          </motion.span>
          {i < nodes.length - 1 && (
            <svg className="flow-line" viewBox="0 0 40 10">
              <motion.path
                d="M0 5 H34 M30 1 L36 5 L30 9"
                fill="none"
                strokeWidth="1.5"
                initial={{ pathLength: 0.2 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i + 0.1, duration: 0.5 }}
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}

function Projects() {
  const [filter, setFilter] = useState('todos')
  const list = projects.filter((p) => filter === 'todos' || p.categories.includes(filter))
  return (
    <section id="proyectos" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Casos de estudio</p>
            <h2 className="section-title">Proyectos que ya están trabajando</h2>
          </div>
          <LayoutGroup id="filters">
            <div className="filters" role="tablist" aria-label="Filtrar proyectos">
              {filters.map((f) => (
                <button
                  key={f.id}
                  id={`filter-${f.id}`}
                  role="tab"
                  aria-selected={filter === f.id}
                  className={filter === f.id ? 'is-active' : ''}
                  onClick={() => setFilter(f.id)}
                >
                  {filter === f.id && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span className="nav-label">{f.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>
        <motion.div layout className="project-list">
          <AnimatePresence mode="popLayout">
            {list.map((p) => <ProjectCard key={p.id} p={p} />)}
          </AnimatePresence>
        </motion.div>
        <Reveal className="also">
          <div className="also-copy">
            <p className="eyebrow">Además</p>
            <h3>Integraciones y automatizaciones con n8n</h3>
            <p className="muted">
              He construido muchos flujos que conectan CRMs, formularios, correo, hojas de cálculo y otras
              herramientas por API, para que la información se mueva sola entre los sistemas de cada equipo.
            </p>
          </div>
          <FlowSketch />
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ servicios, proceso, stack */

function Services() {
  return (
    <section id="servicios" className="section section-alt">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Servicios</p>
            <h2 className="section-title">En qué te puedo ayudar</h2>
          </div>
          <p className="section-sub">Trabajo con equipos de operación, logística, ventas y servicio al cliente que todavía resuelven a mano lo que un sistema o un agente de IA podría hacer solo.</p>
        </Reveal>
        <div className="services">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="service-wrap"
              initial={{ rotateX: 28, y: 50, opacity: 0.3 }}
              whileInView={{ rotateX: 0, y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease }}
              style={{ transformPerspective: 900, transformOrigin: '50% 100%' }}
            >
              <Tilt max={7} glare className="service-tilt">
              <motion.article className="service" whileHover="hover" initial="rest" animate="rest">
                <span className="mono service-n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="mono service-tag">{s.tag}</span>
                <motion.span
                  className="service-fill"
                  aria-hidden="true"
                  variants={{ rest: { scaleY: 0 }, hover: { scaleY: 1 } }}
                  transition={{ duration: 0.45, ease }}
                />
              </motion.article>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section id="proceso" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Cómo trabajo</p>
            <h2 className="section-title">De la bodega al despliegue</h2>
          </div>
        </Reveal>
        <div className="process" ref={ref}>
          <div className="process-rail" aria-hidden="true">
            <motion.div className="process-rail-fill" style={{ scaleY: line }} />
          </div>
          {process.map((p, i) => (
            <Reveal key={p.step} delay={0.05 * i} className="process-step">
              <span className="process-dot" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{p.step}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section id="experiencia" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Experiencia</p>
            <h2 className="section-title">Donde he construido</h2>
          </div>
        </Reveal>
        <div className="exp-grid">
          <div className="timeline-wrap" ref={ref}>
          <div className="timeline-rail" aria-hidden="true"><motion.div className="timeline-fill" style={{ scaleY: line }} /></div>
          <ol className="timeline">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.role + e.period} delay={0.04 * i} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <span className="mono">{e.period}</span>
                <h3>{e.role}</h3>
                <p className="timeline-org">{e.org}</p>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </Reveal>
            ))}
          </ol>
          </div>
          <aside className="exp-side">
            <Reveal>
              <h3 className="mono">Formación</h3>
              <ul className="edu">
                {education.map((ed) => (
                  <li key={ed.title}>
                    <span className="mono">{ed.period}</span>
                    <b>{ed.title}</b>
                    <span>{ed.org}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="mono">Idiomas</h3>
              <ul className="chips">{languages.map((l) => <li key={l}>{l}</li>)}</ul>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="sobre-mi" className="section section-alt">
      <div className="wrap about">
        <Reveal className="about-photo">
          <figure className="portrait">
            <div className="portrait-frame">
              <motion.span
                className="portrait-ring"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              />
              <img src={`${import.meta.env.BASE_URL}media/camila.webp`} alt="Camila Andrea Beleño Cabrales" width="627" height="627" />
            </div>
            <figcaption>
              <b>Ing. Camila Andrea Beleño Cabrales</b>
              <span className="mono">{profile.title} · Ing. Electrónica UIS</span>
            </figcaption>
          </figure>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">Sobre mí</p>
            <h2 className="section-title">Ingeniera electrónica entre la operación, los datos y la IA.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="about-text">
              Soy ingeniera electrónica de la Universidad Industrial de Santander (UIS), especializada en
              inteligencia artificial, ciencia de datos y desarrollo de software. Diseño soluciones de punta a punta
              con LLMs, agentes de IA, pipelines RAG, machine learning y procesamiento de grandes volúmenes de datos
              y señales.
            </p>
            <p className="about-text">
              Desarrollo sistemas a la medida, automatizaciones y dashboards que optimizan procesos operativos y
              administrativos en entornos industriales. Mi base en electrónica y procesamiento de señales me permite
              integrar hardware, datos e IA en soluciones aplicadas al negocio.
            </p>
            <p className="about-quote">
              Entiendo el problema de raíz: conozco el proceso manual, muchas veces porque lo he hecho yo misma, y
              desde ahí construyo la solución que la operación necesita.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="stack">
            {stack.map((g) => (
              <div key={g.group} className="stack-group">
                <h3 className="mono">{g.group}</h3>
                <ul className="chips">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ contacto */

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <section id="contacto" className="contact">
      <Constellation className="contact-net" />
      <div className="wrap">
        <Reveal>
          <p className="eyebrow eyebrow-dark">Contacto</p>
          <h2 className="contact-title">
            ¿Tienes un proceso que <span className="word-mark">se hace a mano</span>?
          </h2>
          <p className="contact-sub">Cuéntame cómo funciona hoy y te digo qué se puede automatizar.</p>
        </Reveal>
        <Reveal delay={0.1} className="contact-row">
          <div className="email-box">
            <span className="mono">Correo</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <motion.button id="copy-email" className="btn btn-tape" onClick={copy} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'ok' : 'copy'}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? 'Correo copiado ✓' : 'Copiar correo'}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <motion.a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost-dark" whileHover={{ y: -2 }}>
            WhatsApp {profile.phone}
          </motion.a>
          <motion.a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost-dark" whileHover={{ y: -2 }}>
            LinkedIn ↗
          </motion.a>
          <motion.a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost-dark" whileHover={{ y: -2 }}>
            GitHub ↗
          </motion.a>
        </Reveal>
      </div>
      <footer className="wrap footer">
        <span>© 2026 {profile.fullName}</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#proyectos" className="skip">Saltar a los proyectos</a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Process />
        <Experience />
        <About />
      </main>
      <Contact />
    </MotionConfig>
  )
}
