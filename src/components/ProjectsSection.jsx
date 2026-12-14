import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Maximize2,
  Monitor,
  RotateCw,
  Smartphone,
  X,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Tag from './Tag'

const deployedProjects = [
  {
    id: 'event-project',
    number: '01',
    category: 'FULL-STACK MERN APPLICATION',
    title: 'Event Discovery & Booking Platform',
    summary:
      'A full-stack MERN application for discovering events, verifying bookings via email OTP, and managing events, seat inventory, and confirmations through user and admin dashboards.',
    liveUrl: 'https://harish-kumar99.github.io/event-project/',
    displayUrl: 'harish-kumar99.github.io/event-project/',
    repoUrl: 'https://github.com/Harish-kumar99/event-project',
    highlightsTitle: 'ARCHITECTURE & WORKFLOWS',
    highlights: [
      {
        label: 'Architecture & Stack',
        text: 'React 19, Vite, Tailwind CSS, Node.js, Express 5, MongoDB (Mongoose), JWT authentication.',
      },
      {
        label: 'Security & Verification',
        text: 'Role-based access control (user / admin), bcryptjs password hashing, and 6-digit email OTP verification backed by MongoDB TTL auto-expiry (5 min).',
      },
      {
        label: 'Cloud Email Reliability',
        text: 'HTTPS email delivery pipeline (Google Apps Script Web App relay with Nodemailer fallback) to bypass SMTP port blocks on cloud free-tier hosting.',
      },
      {
        label: 'Booking & Admin Workflows',
        text: 'Debounced search across title/category/location, booking lifecycle management, and admin confirmation with live seat availability updates.',
      },
      {
        label: 'Deployment',
        text: 'Frontend automated via GitHub Actions to GitHub Pages, backend hosted on Render, and database on MongoDB Atlas.',
      },
    ],
    tags: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express 5',
      'MongoDB',
      'JWT',
      'Render',
      'GitHub Pages',
    ],
  },
  {
    id: 'node-event-loop-playground',
    number: '02',
    category: 'INTERACTIVE DEVELOPER PLAYGROUND',
    title: 'Node.js Event Loop Playground',
    summary:
      'An interactive, browser-based simulator to understand how the Node.js Event Loop works through step-by-step execution — visualizing the Call Stack, process.nextTick() queue, Promise microtask queue, timers, and setImmediate() callbacks.',
    liveUrl: 'https://harish-kumar99.github.io/node_event_loop_playground/',
    displayUrl: 'harish-kumar99.github.io/node_event_loop_playground/',
    repoUrl: 'https://github.com/Harish-kumar99/node_event_loop_playground',
    highlightsTitle: 'INTERACTIVE FEATURES',
    highlights: [
      {
        label: 'Interactive JavaScript Editor',
        text: 'Write and execute supported Node.js snippets directly in the browser with line numbers to identify every source statement.',
      },
      {
        label: 'Call Stack & Queue Visualization',
        text: 'Inspect the currently executing callback on the Call Stack alongside process.nextTick(), Promise microtask, timer, and setImmediate() queues.',
      },
      {
        label: 'Unique Callback Labels',
        text: 'Trace exact callback ordering with labels such as N1(line 23) and N2(line 45) for process.nextTick(), and P1(line 44) for Promise callbacks.',
      },
      {
        label: 'Step-by-Step, Play/Pause & Console',
        text: 'Move forward or backward through execution, play or pause automatic flow, and watch live console output update as each callback executes.',
      },
    ],
    tags: [
      'Node.js',
      'JavaScript',
      'Event Loop',
      'Call Stack',
      'Microtasks',
      'GitHub Pages',
    ],
  },
]

function LivePreviewFrame({ project, onExpand }) {
  const [viewport, setViewport] = useState('desktop')
  const [reloadKey, setReloadKey] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const stageRef = useRef(null)
  const [stageSize, setStageSize] = useState({ width: 520, height: 360 })

  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof ResizeObserver === 'undefined') return

    const updateSize = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height })
      }
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const isMobile = viewport === 'mobile'
  const targetWidth = isMobile ? 390 : 1280
  const frameHeight = isMobile ? Math.max(240, stageSize.height - 28) : stageSize.height
  const maxRenderWidth = isMobile
    ? Math.min(stageSize.width - 28, Math.round(frameHeight * 0.5))
    : stageSize.width
  const scale = Math.max(0.15, Math.min(1, maxRenderWidth / targetWidth))
  const frameWidth = Math.round(targetWidth * scale)
  const virtualHeight = Math.max(320, Math.round(frameHeight / scale))

  const handleReload = () => {
    setLoaded(false)
    setReloadKey((k) => k + 1)
  }

  return (
    <div className="preview-browser">
      <div className="preview-chrome">
        <div className="preview-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <a
          className="preview-address"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          title={`Open ${project.title} in a new tab`}
        >
          <Globe size={11} />
          <span>{project.displayUrl}</span>
        </a>
        <div className="preview-controls">
          <button
            type="button"
            className={`preview-tool-btn ${viewport === 'desktop' ? 'active' : ''}`}
            onClick={() => setViewport('desktop')}
            aria-label="Desktop preview"
            title="Desktop preview"
          >
            <Monitor size={13} />
          </button>
          <button
            type="button"
            className={`preview-tool-btn ${viewport === 'mobile' ? 'active' : ''}`}
            onClick={() => setViewport('mobile')}
            aria-label="Mobile preview"
            title="Mobile preview"
          >
            <Smartphone size={13} />
          </button>
          <button
            type="button"
            className="preview-tool-btn"
            onClick={handleReload}
            aria-label="Reload live preview"
            title="Reload preview"
          >
            <RotateCw size={13} />
          </button>
          <button
            type="button"
            className="preview-tool-btn"
            onClick={() => onExpand(project, viewport)}
            aria-label={`Expand ${project.title} preview`}
            title="Expand preview"
          >
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      <div
        className={`preview-stage ${isMobile ? 'preview-stage-mobile' : ''}`}
        ref={stageRef}
      >
        <div
          className={`preview-viewport ${isMobile ? 'is-mobile' : ''}`}
          style={{ width: `${frameWidth}px`, height: `${frameHeight}px` }}
        >
          {!loaded && (
            <div className="preview-loading" aria-live="polite">
              <span className="status-dot" />
              <span>Loading interactive preview…</span>
            </div>
          )}
          <iframe
            key={`${project.id}-${reloadKey}`}
            src={project.liveUrl}
            title={`${project.title} live preview`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            style={{
              width: `${targetWidth}px`,
              height: `${virtualHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          />
        </div>
      </div>

      <div className="preview-footer">
        <span className="preview-live-badge">
          <i /> LIVE INTERACTIVE APP
        </span>
        <div className="preview-footer-actions">
          <button
            type="button"
            className="preview-expand-link"
            onClick={() => onExpand(project, viewport)}
          >
            <Maximize2 size={12} /> Full preview
          </button>
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Open app <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  )
}

function ProjectPreviewModal({ project, initialViewport, onClose }) {
  const [viewport, setViewport] = useState(initialViewport || 'desktop')
  const [reloadKey, setReloadKey] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="preview-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} interactive preview`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="preview-modal">
        <div className="preview-modal-bar">
          <div className="preview-modal-title">
            <span className="preview-live-badge">
              <i /> LIVE
            </span>
            <strong>{project.title}</strong>
            <span className="preview-modal-url">{project.displayUrl}</span>
          </div>

          <div className="preview-modal-actions">
            <button
              type="button"
              className={`preview-tool-btn ${viewport === 'desktop' ? 'active' : ''}`}
              onClick={() => setViewport('desktop')}
              aria-label="Desktop viewport"
              title="Desktop viewport"
            >
              <Monitor size={14} />
            </button>
            <button
              type="button"
              className={`preview-tool-btn ${viewport === 'mobile' ? 'active' : ''}`}
              onClick={() => setViewport('mobile')}
              aria-label="Mobile viewport"
              title="Mobile viewport"
            >
              <Smartphone size={14} />
            </button>
            <button
              type="button"
              className="preview-tool-btn"
              onClick={() => {
                setLoaded(false)
                setReloadKey((k) => k + 1)
              }}
              aria-label="Reload app"
              title="Reload app"
            >
              <RotateCw size={14} />
            </button>
            <a
              className="button button-primary preview-modal-open"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in new tab <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              className="icon-button preview-modal-close"
              onClick={onClose}
              aria-label="Close preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className={`preview-modal-stage ${viewport === 'mobile' ? 'is-mobile' : ''}`}>
          <div className={`preview-modal-frame ${viewport === 'mobile' ? 'is-mobile' : ''}`}>
            {!loaded && (
              <div className="preview-loading" aria-live="polite">
                <span className="status-dot" />
                <span>Loading live application…</span>
              </div>
            )}
            <iframe
              key={`modal-${project.id}-${reloadKey}`}
              src={project.liveUrl}
              title={`${project.title} expanded live preview`}
              onLoad={() => setLoaded(true)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const [modalState, setModalState] = useState(null)

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading
        eyebrow="DEPLOYED APPLICATIONS"
        title="Live projects & interactive previews."
        description="Production-deployed full-stack apps and interactive developer tools you can inspect, test, and launch right here."
      />

      <div className="projects-list">
        {deployedProjects.map((project) => (
          <article className="project-showcase" key={project.id}>
            <div className="project-details">
              <div className="project-header">
                <span className="work-number">{project.number}</span>
                <span className="work-type">{project.category}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <div className="project-highlights">
                <span className="eyebrow">{project.highlightsTitle}</span>
                <dl className="highlight-list">
                  {project.highlights.map((item) => (
                    <div className="highlight-row" key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="tag-list">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="button button-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open live app <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => setModalState({ project, viewport: 'desktop' })}
                >
                  <Maximize2 size={14} /> Expand preview
                </button>
                {project.repoUrl && (
                  <a
                    className="project-repo-link"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={14} /> Source code <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>

            <LivePreviewFrame
              project={project}
              onExpand={(selectedProject, viewport) =>
                setModalState({ project: selectedProject, viewport })
              }
            />
          </article>
        ))}
      </div>

      {modalState && (
        <ProjectPreviewModal
          project={modalState.project}
          initialViewport={modalState.viewport}
          onClose={() => setModalState(null)}
        />
      )}
    </section>
  )
}
