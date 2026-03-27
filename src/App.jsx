import { forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SmartStickyNavbar } from './SmartStickyNavbar'
import {
  FaBolt,
  FaChartBar,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGithub,
  FaHtml5,
  FaJsSquare,
  FaLinkedin,
  FaProjectDiagram,
  FaPython,
  FaServer,
} from 'react-icons/fa'
import './App.css'
import { details } from 'framer-motion/client'

function FadeInSection({ children, className = '', id }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`fade-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  )
}

const TimelineItem = forwardRef(function TimelineItem(
  { title, subtitle, details, isActive },
  ref
) {
  const innerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  const setRefs = (node) => {
    innerRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  useEffect(() => {
    const node = innerRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={setRefs}
      className={`timeline-item ${isVisible ? 'is-visible' : ''} ${isActive ? 'is-active' : ''}`}
    >
      <h3>{title}</h3>
      <p className="timeline-subtitle">{subtitle}</p>
      <p className="timeline-details">{details}</p>
    </article>
  )
})

TimelineItem.displayName = 'TimelineItem'

function App() {
  const [language, setLanguage] = useState('en')
  const [theme, setTheme] = useState('dark')
  const [activeSection, setActiveSection] = useState('home')
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0)
  const timelineRefs = useRef([])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const sectionIds = ['home', 'projects', 'about', 'skills']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.35, 0.55, 0.75], rootMargin: '-20% 0px -35% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const content = useMemo(
    () => ({
      en: {
        nav: {
          home: 'Home',
          projects: 'Experience',
          about: 'About Me',
          skills: 'Skills',
        },
        available: 'Available for work',
        studentLabel: 'Systems Engineering Student',
        heroBio:
          'Systems Engineering student focused on building scalable software solutions and efficient backend architectures.',
        downloadCv: 'Download CV',
        projectsTitle: 'Experiencie',
        skillsTitle: 'Technical Skills',
        aboutTitle: 'About Me',
        aboutText:
          'Third-year Systems Engineering student specializing in Backend Development and Software Architecture. My approach combines technical rigor—applying SOLID and Clean Code principles—with a practical mindset focused on delivering scalable solutions. Experienced in designing complex systems using Agile methodologies (Scrum) and creating detailed technical documentation.',
      },
      es: {
        nav: {
          home: 'Inicio',
          projects: 'Experiencia',
          about: 'Sobre mi',
          skills: 'Skills',
        },
        available: 'Disponible para trabajar',
        studentLabel: 'Estudiante de Ingenieria en Sistemas',
        heroBio:
          'Estudiante de Ingenieria en Sistemas enfocado en construir soluciones de software escalables y arquitecturas backend eficientes.',
        downloadCv: 'Descargar CV',
        projectsTitle: 'Experinecia',
        skillsTitle: 'Habilidades Tecnicas',
        aboutTitle: 'Sobre Mi',
        aboutText:
          'Estudiante de 3° año de Ingeniería en Sistemas orientado al desarrollo Backend y la Arquitectura de Software. Mi enfoque combina la rigurosidad técnica —aplicando principios SOLID y Clean Code— con una mentalidad práctica dirigida a la entrega de soluciones escalables. Experiencia en el diseño de sistemas complejos bajo metodologías Agile (Scrum) y documentación técnica detallada.'      },
    }),
    []
  )

  const skills = useMemo(
    () => [
      {
        title: 'Languages',
        items: [
          { name: 'Python', icon: FaPython },
          { name: 'C#.NET', icon: FaCode },
          { name: 'JavaScript', icon: FaJsSquare },
        ],
      },
      {
        title: 'Web / Frameworks',
        items: [
          { name: 'FastAPI', icon: FaBolt },
          { name: 'HTML5', icon: FaHtml5 },
          { name: 'CSS3', icon: FaCss3Alt },
        ],
      },
      {
        title: 'Databases',
        items: [
          { name: 'SQL Server', icon: FaServer },
          { name: 'MongoDB', icon: FaDatabase },
        ],
      },
      {
        title: 'Tools / Analysis',
        items: [
          { name: 'Power BI', icon: FaChartBar },
          { name: 'GitHub', icon: FaGithub },
          { name: 'Enterprise Architect', icon: FaProjectDiagram },
        ],
      },
    ],
    []
  )

  const t = content[language]
  const timelineEntries = {
    en: [
      {
        title: 'UAI - Information Systems Engineering',
        subtitle: '3rd Year · Universidad Abierta Interamericana',
        details:
          'Training in software architecture, requirements analysis, technical documentation, Scrum workflows, and object-oriented design.',
      },
      {
        title: 'Rohan - Multi-branch Supply and Logistics Management System',
        subtitle: 'October 2025 - Present · Autonomous project',
        details:
          'Development of a comprehensive inventory and supply chain management solution using .NET and SQL Server. The project features a layered architecture (SOC) based on SOLID principles, implementing a batch and expiration date traceability engine that enables real-time stock management across multiple physical locations. It includes an automated purchasing module that consolidates internal requirements into supplier-optimized purchase orders.',
      },
      {
        title: 'Research Project - Multimodal Emotion Analysis with AI',
        subtitle: 'March 2025 - November 2025',
        details: 'Development of a scalable system for the detection and classification of human emotions. Evolution from monolithic architecture to microservices in the cloud.',
      },
    ],
    es: [
      {
        title: 'UAI - Ingenieria en Sistemas de Informacion',
        subtitle: '3er ano · Universidad Abierta Interamericana',
        details:
          'Formación en arquitectura de software, análisis de requerimientos, documentación técnica, trabajo con Scrum y programacion orientado a objetos.',
      },
      {
        title: 'Rohan - Sistema de Gestión de Suministros y Logística Multisucursal',
        subtitle: 'Octubre 2025 - Actualidad · Proyecto autonomo ',
        details:
          'Desarrollo de una solución integral para el control de inventario y cadena de abastecimiento utilizando .NET y SQL Server. El proyecto destaca por una arquitectura basada en capas (SOC) y principios SOLID, implementando un motor de trazabilidad por lotes y vencimientos que permite la gestión de stock en tiempo real entre múltiples sedes físicas. Incluye un módulo de compras automatizado que consolida requerimientos internos en órdenes de compra optimizadas por proveedor.',
      },
      {
        title: 'Proyecto de Investigación - Análisis Multimodal de Emociones con IA',
        subtitle: 'Marzo 2025 - Noviembre 2025',
        details: 'Desarrollo de un sistema escalable para la detección y clasificación de emociones humanas. Evolución de arquitectura monolítica a microservicios en la nube.',
      },
    ],
  }

  useEffect(() => {
    const count = timelineEntries[language].length
    let raf = 0
    let observer

    const setup = () => {
      const elements = []
      for (let i = 0; i < count; i += 1) {
        const el = timelineRefs.current[i]
        if (el) elements.push({ el, index: i })
      }
      if (elements.length === 0) return

      const ratioByIndex = new Map()

      const elToIndex = new Map(elements.map(({ el, index }) => [el, index]))

      observer = new IntersectionObserver(
        (observed) => {
          observed.forEach((entry) => {
            const idx = elToIndex.get(entry.target)
            if (idx !== undefined) ratioByIndex.set(idx, entry.intersectionRatio)
          })
          let bestIdx = 0
          let bestRatio = -1
          for (let i = 0; i < count; i += 1) {
            const r = ratioByIndex.get(i) ?? 0
            if (r > bestRatio) {
              bestRatio = r
              bestIdx = i
            }
          }
          if (bestRatio > 0.08) setActiveTimelineIndex(bestIdx)
        },
        {
          threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
          rootMargin: '-14% 0px -38% 0px',
        }
      )

      elements.forEach(({ el }) => observer.observe(el))
    }

    raf = requestAnimationFrame(setup)

    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
    }
  }, [language])

  return (
    <main className="page-shell">
      <SmartStickyNavbar
        nav={t.nav}
        activeSection={activeSection}
        language={language}
        onLanguageToggle={() => setLanguage((lang) => (lang === 'en' ? 'es' : 'en'))}
        theme={theme}
        onThemeToggle={() => setTheme((mode) => (mode === 'dark' ? 'light' : 'dark'))}
      />

      <div className="content-flow">
        <FadeInSection className="hero" id="home">
          <a
            className="status-badge"
            href="https://www.linkedin.com/in/tomas-hernan-rios-6503b61a9/"
            target="_blank"
            rel="noreferrer"
          >
            {t.available}
          </a>
          <p className="hero-status">{t.studentLabel}</p>
          <h1 className="hero-name">Tomás Hernán Rios</h1>
          <p className="hero-bio">{t.heroBio}</p>
          <div className="hero-cta">
            <a className="contact-btn" href="/CV-Rios-Tomas-2026.pdf" download>
              {t.downloadCv}
            </a>
            <a
              href="https://www.linkedin.com/in/tomas-hernan-rios-6503b61a9/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a href="https://github.com/TomiRiosdev" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </FadeInSection>

        <FadeInSection className="timeline-wrap" id="projects">
          <h2>{t.projectsTitle}</h2>
          <div className="timeline">
            {timelineEntries[language].map((entry, index) => (
              <TimelineItem
                ref={(el) => {
                  timelineRefs.current[index] = el
                }}
                key={entry.title}
                isActive={activeTimelineIndex === index}
                title={entry.title}
                subtitle={entry.subtitle}
                details={entry.details}
              />
            ))}
          </div>
        </FadeInSection>

        <FadeInSection id="about">
          <h2>{t.aboutTitle}</h2>
          <p className="about-copy">{t.aboutText}</p>
        </FadeInSection>

        <FadeInSection id="skills">
          <h2>{t.skillsTitle}</h2>
          <div className="skills-stack">
            {skills.map((category) => (
              <article key={category.title} className="skills-category">
                <h3>{category.title}</h3>
                <div className="skills-grid">
                  {category.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={item.name}
                        className="skill-card"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                      >
                        <Icon className="skill-icon" aria-hidden="true" />
                        <span>{item.name}</span>
                      </motion.div>
                    )
                  })}
                </div>
              </article>
            ))}
          </div>
        </FadeInSection>
      </div>
    </main>
  )
}

export default App
