import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock3,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Maximize2,
  Monitor,
  RotateCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Tag from './Tag'

const featuredProjects = [
  {
    id: 'local-ai-assistant',
    filterGroup: 'ai-backend',
    category: 'PYTHON · LOCAL GENAI & RAG',
    statusLabel: 'ACTIVE BUILD · PERSONAL AI PROJECT',
    statusTone: 'progress',
    title: 'Local AI Assistant (Python RAG)',
    summary:
      'A privacy-first local AI assistant built in Python to ingest documents, generate embeddings, retrieve relevant context via vector search, and answer grounded queries using local LLMs served through Ollama.',
    completedFeatures: [
      'Document processing pipeline for loading and chunking local files into searchable segments',
      'Embedding generation and vector search integration for semantic context retrieval',
      'Local LLM inference wired through Ollama for Retrieval-Augmented Generation (RAG)',
    ],
    inProgressFeatures: [
      'Expanding vector database workflows with ChromaDB for persistent collection management',
      'Refining retrieval relevance, chunking strategies, and conversational follow-up handling',
    ],
    pipelineStages: [
      {
        id: 'ingest',
        label: 'Document Processing',
        icon: FileText,
        state: 'Completed',
        detail:
          'Parses local documents and splits content into overlapping text chunks ready for embedding.',
      },
      {
        id: 'embed',
        label: 'Embeddings',
        icon: Cpu,
        state: 'Completed',
        detail:
          'Converts processed document chunks and user queries into dense vector representations in Python.',
      },
      {
        id: 'search',
        label: 'Vector Search',
        icon: Database,
        state: 'Completed · Expanding',
        detail:
          'Matches query vectors against indexed chunks for semantic retrieval; exploring ChromaDB persistence.',
      },
      {
        id: 'rag',
        label: 'Ollama RAG Generation',
        icon: Bot,
        state: 'Completed',
        detail:
          'Injects retrieved context into local Ollama model prompts to generate grounded responses offline.',
      },
    ],
    tags: ['Python', 'RAG', 'Ollama', 'Embeddings', 'Vector Search', 'LLMs', 'ChromaDB (Exploring)'],
  },
  {
    id: 'event-project',
    filterGroup: 'fullstack',
    category: 'FULL-STACK MERN APPLICATION',
    statusLabel: 'LIVE DEPLOYMENT',
    statusTone: 'live',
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
    filterGroup: 'fullstack',
    category: 'INTERACTIVE DEVELOPER PLAYGROUND',
    statusLabel: 'LIVE DEPLOYMENT',
    statusTone: 'live',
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

const enterpriseSystems = [
  {
    id: 'aws-modernization',
    category: 'BACKEND & CLOUD ARCHITECTURE',
    title: 'AWS Lambda-to-ECS Modernization',
    description:
      'Consolidated 25 AWS Lambda functions into 5 modular ECS services and migrated API Gateway integrations to HTTP Proxy via VPC Link and an Internal Network Load Balancer.',
    outcome:
      'Eliminated cold starts and reduced deployment overhead while preserving existing API contracts.',
    tags: ['AWS Lambda', 'Amazon ECS', 'API Gateway', 'VPC Link', 'Internal NLB'],
  },
  {
    id: 'privacy-vault',
    category: 'DATA SECURITY & RELIABILITY',
    title: 'Data Privacy Vault & Migration Framework',
    description:
      'Owned development and maintenance of a standalone customer data security service, including an idempotent data migration framework engineered with checkpointing and retry-safe execution.',
    outcome:
      'Safe, repeatable production migrations and dependable customer data isolation.',
    tags: ['Node.js', 'TypeScript', 'AWS', 'Checkpointing', 'Data Security'],
  },
  {
    id: 'b2b-portal',
    category: 'ENTERPRISE FULL-STACK DELIVERY',
    title: 'B2B Admin & Advisor Portal',
    description:
      'Led a 3-member engineering team to evolve a proof of concept into a production client-facing platform featuring AWS Cognito 2FA, LinkedIn connection uploads, Apollo API enrichment, and AI-driven persona search.',
    outcome:
      'Delivered to production with zero post-release incidents and 30% faster CI/CD & runtime performance.',
    tags: ['Node.js', 'React.js', 'PostgreSQL', 'AWS Cognito', 'Apollo API'],
  },
]

function LocalAssistantPreview({ project }) {
  const [selectedStage, setSelectedStage] = useState(project.pipelineStages[0].id)
  const activeStage =
    project.pipelineStages.find((stage) => stage.id === selectedStage) ||
    project.pipelineStages[0]

  return (
    <div className="rag-preview-panel">
      <div className="rag-preview-head">
        <span className="rag-preview-title">
          <Sparkles size={13} /> Implemented RAG Pipeline
        </span>
        <span className="rag-preview-env">Local Python · Offline LLM</span>
      </div>

      <div className="rag-stage-list" role="tablist" aria-label="RAG pipeline stages">
        {project.pipelineStages.map((stage) => {
          const Icon = stage.icon
          const isActive = stage.id === activeStage.id
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`rag-stage-item ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedStage(stage.id)}
            >
              <span className="rag-stage-icon">
                <Icon size={15} />
              </span>
              <span className="rag-stage-meta">
                <strong>{stage.label}</strong>
                <small>{stage.state}</small>
              </span>
            </button>
          )
        })}
      </div>

      <div className="rag-stage-detail" role="tabpanel">
        <div className="rag-detail-top">
          <span className="eyebrow">SELECTED STAGE</span>
          <span className="rag-state-pill">{activeStage.state}</span>
        </div>
        <h4>{activeStage.label}</h4>
        <p>{activeStage.detail}</p>
      </div>
    </div>
  )
}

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

export default function ProjectsSection({ githubUrl }) {
  const [modalState, setModalState] = useState(null)
  const [filter, setFilter] = useState('all')

  const showFeatured =
    filter === 'all' || filter === 'ai-backend' || filter === 'fullstack'
  const visibleFeatured =
    filter === 'all'
      ? featuredProjects
      : featuredProjects.filter((p) => p.filterGroup === filter)
  const showEnterprise = filter === 'all' || filter === 'enterprise'

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading
        eyebrow="FEATURED PROJECTS & ARCHITECTURE"
        title="Backend systems, GenAI workflows & live applications."
        description="A combination of hands-on AI engineering, deployed full-stack applications with interactive previews, and enterprise backend architecture delivered in production."
      />

      <div className="projects-filter-bar" role="tablist" aria-label="Filter projects">
        {[
          ['all', 'All Projects'],
          ['ai-backend', 'AI & Python RAG'],
          ['fullstack', 'Full-Stack & Live Demos'],
          ['enterprise', 'Enterprise Backend'],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            className={`filter-pill ${filter === key ? 'active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {showFeatured && visibleFeatured.length > 0 && (
        <div className="projects-list">
          {visibleFeatured.map((project) => (
            <article className="project-showcase" key={project.id}>
              <div className="project-details">
                <div className="project-header">
                  <span className="work-type">{project.category}</span>
                  <span className={`project-status-badge tone-${project.statusTone}`}>
                    <i /> {project.statusLabel}
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                {project.completedFeatures ? (
                  <div className="project-status-split">
                    <div className="status-block">
                      <span className="status-block-label completed">
                        <CheckCircle2 size={13} /> Implemented Features
                      </span>
                      <ul>
                        {project.completedFeatures.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="status-block">
                      <span className="status-block-label wip">
                        <Clock3 size={13} /> Work in Progress
                      </span>
                      <ul>
                        {project.inProgressFeatures.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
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
                )}

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        className="button button-primary"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open live demo <ArrowUpRight size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <button
                        type="button"
                        className="button button-secondary"
                        onClick={() => setModalState({ project, viewport: 'desktop' })}
                      >
                        <Maximize2 size={14} /> Expand preview
                      </button>
                    )}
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
                )}
              </div>

              {project.pipelineStages ? (
                <LocalAssistantPreview project={project} />
              ) : (
                <LivePreviewFrame
                  project={project}
                  onExpand={(selectedProject, viewport) =>
                    setModalState({ project: selectedProject, viewport })
                  }
                />
              )}
            </article>
          ))}
        </div>
      )}

      {showEnterprise && (
        <div className="enterprise-subsection">
          <div className="subsection-header">
            <span className="eyebrow">ENTERPRISE PRODUCTION WORK</span>
            <h3>Production architecture & backend engineering</h3>
            <p>
              Generalized highlights from enterprise engagements; proprietary code and client details remain confidential.
            </p>
          </div>

          <div className="enterprise-grid">
            {enterpriseSystems.map((item) => (
              <article className="enterprise-card" key={item.id}>
                <div className="enterprise-card-top">
                  <span className="work-type">{item.category}</span>
                  <ShieldCheck size={15} className="enterprise-shield" aria-hidden="true" />
                </div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="work-outcome">
                  <span>PRODUCTION IMPACT</span>
                  <p>{item.outcome}</p>
                </div>
                <div className="tag-list">
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="github-callout">
        <div>
          <span className="eyebrow">MORE CODE & EXPERIMENTS</span>
          <h3>Explore my GitHub repositories.</h3>
          <p>Full-stack builds, developer utilities, and ongoing GenAI experiments.</p>
        </div>
        <a
          className="button button-secondary"
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} /> Visit GitHub <ArrowUpRight size={15} />
        </a>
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
