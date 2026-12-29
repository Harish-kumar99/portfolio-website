import { useEffect, useState } from 'react'
import {
  Code2,
  Cpu,
  FileCode,
  GitBranch,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import mermaidSource from '../diagrams/local-ai-assistant-architecture.mmd?raw'
import {
  architectureExplanations,
  architectureNodes,
} from '../data/localAiAssistantData'

const FLOW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'chat', label: 'Normal Chat' },
  { id: 'rag', label: 'Document Q&A' },
  { id: 'ingest', label: 'Ingestion' },
]

const FLOW_NODE_SETS = {
  all: null,
  chat: new Set(['U', 'UI', 'NC', 'OC', 'GEM', 'RESP', 'DB']),
  rag: new Set(['U', 'UI', 'RAG', 'QE', 'VS', 'RET', 'PROMPT', 'GEM', 'DB']),
  ingest: new Set(['PDF', 'EXT', 'CH', 'EMB', 'VS', 'NC', 'RAG', 'DB']),
}

const FLOW_EDGE_SETS = {
  all: null,
  chat: new Set(['U-UI', 'UI-NC', 'NC-OC', 'OC-GEM', 'GEM-RESP', 'RESP-UI', 'NC-DB']),
  rag: new Set(['U-UI', 'UI-RAG', 'RAG-QE', 'QE-VS', 'VS-RET', 'RET-PROMPT', 'PROMPT-GEM', 'RAG-DB']),
  ingest: new Set(['PDF-EXT', 'EXT-CH', 'CH-EMB', 'EMB-VS', 'NC-DB', 'RAG-DB']),
}

const NODE_LAYOUT = [
  { id: 'U', x: 495, y: 20, w: 130, h: 42, kind: 'pill' },
  { id: 'UI', x: 472, y: 102, w: 176, h: 46, kind: 'box' },
  { id: 'NC', x: 110, y: 206, w: 204, h: 48, kind: 'box' },
  { id: 'OC', x: 124, y: 316, w: 176, h: 46, kind: 'box' },
  { id: 'RESP', x: 26, y: 492, w: 184, h: 46, kind: 'box' },
  { id: 'GEM', x: 352, y: 416, w: 212, h: 68, kind: 'llm' },
  { id: 'DB', x: 390, y: 256, w: 136, h: 60, kind: 'cylinder' },
  { id: 'RAG', x: 642, y: 206, w: 182, h: 48, kind: 'box' },
  { id: 'QE', x: 638, y: 314, w: 190, h: 46, kind: 'box' },
  { id: 'RET', x: 640, y: 424, w: 186, h: 46, kind: 'box' },
  { id: 'PROMPT', x: 580, y: 540, w: 236, h: 48, kind: 'box' },
  { id: 'PDF', x: 902, y: 94, w: 176, h: 44, kind: 'box' },
  { id: 'EXT', x: 892, y: 182, w: 196, h: 44, kind: 'box' },
  { id: 'CH', x: 882, y: 270, w: 216, h: 44, kind: 'box' },
  { id: 'EMB', x: 892, y: 358, w: 196, h: 44, kind: 'box' },
  { id: 'VS', x: 906, y: 454, w: 152, h: 64, kind: 'cylinder' },
]

const EDGES = [
  { id: 'U-UI', d: 'M 560 62 L 560 102', tone: 'entry' },
  {
    id: 'UI-NC',
    d: 'M 472 128 C 365 128, 250 154, 212 206',
    tone: 'chat',
    label: 'Normal Chat',
    labelPos: { x: 320, y: 144 },
  },
  { id: 'NC-OC', d: 'M 212 254 L 212 316', tone: 'chat' },
  { id: 'OC-GEM', d: 'M 212 362 C 212 414, 286 442, 352 444', tone: 'chat' },
  { id: 'GEM-RESP', d: 'M 352 462 C 275 468, 252 515, 210 515', tone: 'chat' },
  {
    id: 'RESP-UI',
    d: 'M 54 492 L 54 125 C 54 114, 62 110, 74 110 L 472 110',
    tone: 'chat',
  },
  {
    id: 'UI-RAG',
    d: 'M 648 128 C 700 128, 733 158, 733 206',
    tone: 'rag',
    label: 'Document Q&A',
    labelPos: { x: 716, y: 144 },
  },
  { id: 'PDF-EXT', d: 'M 990 138 L 990 182', tone: 'ingest' },
  { id: 'EXT-CH', d: 'M 990 226 L 990 270', tone: 'ingest' },
  { id: 'CH-EMB', d: 'M 990 314 L 990 358', tone: 'ingest' },
  { id: 'EMB-VS', d: 'M 990 402 L 990 454', tone: 'ingest' },
  { id: 'RAG-QE', d: 'M 733 254 L 733 314', tone: 'rag' },
  { id: 'QE-VS', d: 'M 828 337 C 864 337, 868 468, 906 472', tone: 'rag' },
  { id: 'VS-RET', d: 'M 906 494 C 868 494, 862 447, 826 447', tone: 'rag' },
  { id: 'RET-PROMPT', d: 'M 733 470 L 733 508 C 733 526, 704 526, 704 540', tone: 'rag' },
  { id: 'PROMPT-GEM', d: 'M 580 564 C 500 564, 458 532, 458 484', tone: 'rag' },
  { id: 'NC-DB', d: 'M 314 234 C 350 234, 362 286, 390 286', tone: 'persistence' },
  { id: 'RAG-DB', d: 'M 642 234 C 600 234, 560 286, 526 286', tone: 'persistence' },
]

const GROUP_STYLES = {
  entry: { fill: '#132036', stroke: '#38bdf8', text: '#eef2f8', tag: 'UI' },
  chat: { fill: '#0f252b', stroke: '#34d399', text: '#ecfdf5', tag: 'CHAT' },
  llm: { fill: '#0c233a', stroke: '#38bdf8', text: '#f0f9ff', tag: 'CENTRAL LLM' },
  rag: { fill: '#10213a', stroke: '#0ea5e9', text: '#e0f2fe', tag: 'RAG' },
  ingest: { fill: '#161e34', stroke: '#818cf8', text: '#eef2ff', tag: 'INGESTION' },
  vector: { fill: '#12223c', stroke: '#38bdf8', text: '#e0f2fe', tag: 'VECTOR DB' },
  persistence: { fill: '#1b2234', stroke: '#94a3b8', text: '#f1f5f9', tag: 'SQLITE' },
}

const EDGE_COLORS = {
  entry: '#7dd3fc',
  chat: '#34d399',
  rag: '#38bdf8',
  ingest: '#818cf8',
  persistence: '#94a3b8',
}

function DiagramSvg({ flowFilter, activeNodeId, onSelectNode, zoom, compact = false }) {
  const activeNodes = FLOW_NODE_SETS[flowFilter]
  const activeEdges = FLOW_EDGE_SETS[flowFilter]

  return (
    <svg
      viewBox="0 0 1120 618"
      className="arch-svg"
      role="img"
      aria-label="Local AI Assistant system architecture diagram"
      style={
        compact && zoom === 1
          ? { width: '100%', minWidth: 0 }
          : {
              width: `${Math.round(zoom * 100)}%`,
              minWidth: zoom > 1 ? `${Math.round(840 * zoom)}px` : '680px',
            }
      }
    >
      <defs>
        <pattern id="arch-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M 28 0 L 0 0 0 28"
            fill="none"
            stroke="rgba(148, 163, 184, 0.08)"
            strokeWidth="1"
          />
        </pattern>

        {Object.entries(EDGE_COLORS).map(([tone, color]) => (
          <marker
            key={tone}
            id={`arrow-${tone}`}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill={color} />
          </marker>
        ))}

        <filter id="gemma-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#38bdf8" floodOpacity="0.28" />
        </filter>
      </defs>

      <rect x="0" y="0" width="1120" height="618" rx="10" fill="#080e1a" />
      <rect x="0" y="0" width="1120" height="618" rx="10" fill="url(#arch-grid)" />

      <rect
        x="14"
        y="174"
        width="318"
        height="386"
        rx="10"
        fill="rgba(52, 211, 153, 0.03)"
        stroke="rgba(52, 211, 153, 0.22)"
        strokeDasharray="5 5"
      />
      <text x="28" y="194" className="arch-zone-label" fill="#34d399">
        NORMAL CHAT FLOW
      </text>

      <rect
        x="560"
        y="174"
        width="292"
        height="428"
        rx="10"
        fill="rgba(56, 189, 248, 0.03)"
        stroke="rgba(56, 189, 248, 0.24)"
        strokeDasharray="5 5"
      />
      <text x="574" y="194" className="arch-zone-label" fill="#38bdf8">
        DOCUMENT Q&amp;A (RAG) FLOW
      </text>

      <rect
        x="866"
        y="58"
        width="242"
        height="480"
        rx="10"
        fill="rgba(129, 140, 248, 0.035)"
        stroke="rgba(129, 140, 248, 0.24)"
        strokeDasharray="5 5"
      />
      <text x="880" y="78" className="arch-zone-label" fill="#a5b4fc">
        PDF INGESTION &amp; CHROMADB
      </text>

      {EDGES.map((edge) => {
        const dimmed = activeEdges && !activeEdges.has(edge.id)
        const stroke = EDGE_COLORS[edge.tone]
        return (
          <g key={edge.id} style={{ opacity: dimmed ? 0.16 : 0.92, transition: 'opacity .2s' }}>
            <path
              d={edge.d}
              fill="none"
              stroke={stroke}
              strokeWidth={edge.tone === 'rag' || edge.tone === 'chat' ? 2 : 1.75}
              strokeDasharray={edge.tone === 'persistence' ? '4 4' : undefined}
              markerEnd={`url(#arrow-${edge.tone})`}
            />
            {edge.label && (
              <g transform={`translate(${edge.labelPos.x}, ${edge.labelPos.y})`}>
                <rect
                  x="-54"
                  y="-11"
                  width="108"
                  height="22"
                  rx="11"
                  fill="#0b1526"
                  stroke={stroke}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill={stroke}
                  className="arch-edge-label"
                >
                  {edge.label}
                </text>
              </g>
            )}
          </g>
        )
      })}

      {NODE_LAYOUT.map((node) => {
        const meta = architectureNodes[node.id]
        const style = GROUP_STYLES[meta.group]
        const isSelected = activeNodeId === node.id
        const dimmed = activeNodes && !activeNodes.has(node.id)
        const cx = node.x + node.w / 2
        const cy = node.y + node.h / 2

        return (
          <g
            key={node.id}
            className="arch-node"
            style={{ opacity: dimmed ? 0.22 : 1, transition: 'opacity .2s' }}
            onMouseEnter={() => onSelectNode(node.id)}
            onClick={() => onSelectNode(node.id)}
            role="button"
            tabIndex={0}
            aria-label={`${meta.label}: ${meta.summary}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelectNode(node.id)
              }
            }}
          >
            {node.kind === 'cylinder' ? (
              <g filter={isSelected ? 'url(#gemma-glow)' : undefined}>
                <path
                  d={`M ${node.x} ${node.y + 11}
                      L ${node.x} ${node.y + node.h - 11}
                      A ${node.w / 2} 11 0 0 0 ${node.x + node.w} ${node.y + node.h - 11}
                      L ${node.x + node.w} ${node.y + 11} Z`}
                  fill={style.fill}
                  stroke={isSelected ? '#7dd3fc' : style.stroke}
                  strokeWidth={isSelected ? 2.2 : 1.5}
                />
                <ellipse
                  cx={cx}
                  cy={node.y + 11}
                  rx={node.w / 2}
                  ry="11"
                  fill="#172845"
                  stroke={isSelected ? '#7dd3fc' : style.stroke}
                  strokeWidth={isSelected ? 2.2 : 1.5}
                />
                <text x={cx} y={cy + 9} textAnchor="middle" fill={style.text} className="arch-node-title">
                  {meta.label}
                </text>
                <text x={cx} y={cy + 23} textAnchor="middle" fill="#94a3b8" className="arch-node-sub">
                  {style.tag}
                </text>
              </g>
            ) : node.kind === 'llm' ? (
              <g filter="url(#gemma-glow)">
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="10"
                  fill={style.fill}
                  stroke={isSelected ? '#e0f2fe' : '#38bdf8'}
                  strokeWidth={isSelected ? 2.6 : 2.1}
                />
                <rect
                  x={cx - 46}
                  y={node.y - 10}
                  width="92"
                  height="18"
                  rx="9"
                  fill="#38bdf8"
                />
                <text x={cx} y={node.y + 2} textAnchor="middle" fill="#061320" className="arch-llm-badge">
                  CENTRAL LLM
                </text>
                <text x={cx} y={cy + 2} textAnchor="middle" fill="#f8fafc" className="arch-llm-title">
                  {meta.label}
                </text>
                <text x={cx} y={cy + 20} textAnchor="middle" fill="#7dd3fc" className="arch-node-sub">
                  Local Inference via Ollama
                </text>
              </g>
            ) : (
              <g filter={isSelected ? 'url(#gemma-glow)' : undefined}>
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={node.kind === 'pill' ? 21 : 8}
                  fill={style.fill}
                  stroke={isSelected ? '#7dd3fc' : style.stroke}
                  strokeWidth={isSelected ? 2.2 : 1.4}
                />
                <text
                  x={cx}
                  y={cy + (node.kind === 'pill' ? 4 : -1)}
                  textAnchor="middle"
                  fill={style.text}
                  className="arch-node-title"
                >
                  {meta.label}
                </text>
                {node.kind !== 'pill' && (
                  <text x={cx} y={cy + 14} textAnchor="middle" fill="#94a3b8" className="arch-node-sub">
                    {style.tag}
                  </text>
                )}
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function LocalAiArchitectureModal({ onClose }) {
  const [flowFilter, setFlowFilter] = useState('all')
  const [activeNodeId, setActiveNodeId] = useState('GEM')
  const [zoom, setZoom] = useState(1)
  const [showMermaid, setShowMermaid] = useState(false)

  const selectedNode = architectureNodes[activeNodeId] || architectureNodes.GEM

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const adjustZoom = (delta) => {
    setZoom((prev) => Math.max(0.85, Math.min(1.6, Number((prev + delta).toFixed(2)))))
  }

  return (
    <div
      className="preview-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Local AI Assistant architecture diagram"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="preview-modal arch-modal">
        <div className="preview-modal-bar">
          <div className="preview-modal-title">
            <span className="arch-local-badge">
              <i /> LOCAL AI INFERENCE
            </span>
            <strong>Local AI Assistant — System Architecture</strong>
          </div>

          <div className="preview-modal-actions">
            <button
              type="button"
              className="preview-tool-btn"
              onClick={() => adjustZoom(-0.15)}
              aria-label="Zoom out diagram"
              title="Zoom out"
            >
              <ZoomOut size={14} />
            </button>
            <button
              type="button"
              className="preview-tool-btn"
              onClick={() => setZoom(1)}
              aria-label="Reset diagram zoom"
              title="Reset zoom"
            >
              <RotateCcw size={13} />
            </button>
            <button
              type="button"
              className="preview-tool-btn"
              onClick={() => adjustZoom(0.15)}
              aria-label="Zoom in diagram"
              title="Zoom in"
            >
              <ZoomIn size={14} />
            </button>
            <button
              type="button"
              className={`preview-tool-btn ${showMermaid ? 'active' : ''}`}
              onClick={() => setShowMermaid((v) => !v)}
              aria-label="Toggle Mermaid source"
              title="View Mermaid source"
            >
              <Code2 size={14} />
            </button>
            <button
              type="button"
              className="icon-button preview-modal-close"
              onClick={onClose}
              aria-label="Close architecture modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="arch-modal-body">
          <div className="arch-modal-filters">
            {FLOW_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`arch-pill ${flowFilter === item.id ? 'active' : ''}`}
                onClick={() => setFlowFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="arch-scroll-wrap">
            <DiagramSvg
              flowFilter={flowFilter}
              activeNodeId={activeNodeId}
              onSelectNode={setActiveNodeId}
              zoom={zoom}
            />
          </div>

          <div className="arch-node-inspector" aria-live="polite">
            <div className="arch-inspector-meta">
              <span className="arch-inspector-badge">
                <Cpu size={13} /> {selectedNode.label}
              </span>
              <span className="arch-inspector-module">
                <FileCode size={12} /> {selectedNode.module}
              </span>
            </div>
            <p>{selectedNode.summary}</p>
          </div>

          {showMermaid && (
            <div className="arch-mermaid-drawer">
              <div className="arch-mermaid-head">
                <span>src/diagrams/local-ai-assistant-architecture.mmd</span>
                <button type="button" onClick={() => setShowMermaid(false)}>
                  Hide source
                </button>
              </div>
              <pre>
                <code>{mermaidSource}</code>
              </pre>
            </div>
          )}

          <div className="arch-modal-flows">
            {architectureExplanations.map((item) => (
              <div className="arch-mini-flow" key={item.id}>
                <strong>{item.title}</strong>
                <span>{item.flow}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LocalAiArchitectureDiagram({ onExpand }) {
  const [flowFilter, setFlowFilter] = useState('all')
  const [activeNodeId, setActiveNodeId] = useState('GEM')
  const [showMermaid, setShowMermaid] = useState(false)

  const selectedNode = architectureNodes[activeNodeId] || architectureNodes.GEM

  return (
    <div className="arch-preview-card">
      <div className="preview-chrome arch-chrome">
        <div className="arch-chrome-title">
          <GitBranch size={13} />
          <span>System Architecture · RAG &amp; Local LLM</span>
        </div>

        <div className="arch-chrome-filters" role="tablist" aria-label="Filter architecture flow">
          {FLOW_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={flowFilter === item.id}
              className={`arch-mini-pill ${flowFilter === item.id ? 'active' : ''}`}
              onClick={() => setFlowFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="preview-controls">
          <button
            type="button"
            className={`preview-tool-btn ${showMermaid ? 'active' : ''}`}
            onClick={() => setShowMermaid((v) => !v)}
            aria-label="Toggle Mermaid source"
            title="Mermaid source"
          >
            <Code2 size={13} />
          </button>
          <button
            type="button"
            className="preview-tool-btn"
            onClick={onExpand}
            aria-label="Expand architecture diagram"
            title="Expand diagram"
          >
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      <div className="arch-compact-stage">
        {showMermaid ? (
          <div className="arch-mermaid-inline">
            <div className="arch-mermaid-head">
              <span>src/diagrams/local-ai-assistant-architecture.mmd</span>
              <button type="button" onClick={() => setShowMermaid(false)}>
                View diagram
              </button>
            </div>
            <pre>
              <code>{mermaidSource}</code>
            </pre>
          </div>
        ) : (
          <DiagramSvg
            flowFilter={flowFilter}
            activeNodeId={activeNodeId}
            onSelectNode={setActiveNodeId}
            zoom={1}
            compact
          />
        )}
      </div>

      <div className="arch-compact-inspector" aria-live="polite">
        <div className="arch-inspector-meta">
          <span className="arch-inspector-badge">
            <Cpu size={12} /> {selectedNode.label}
          </span>
          <span className="arch-inspector-module">
            <FileCode size={11} /> {selectedNode.module}
          </span>
        </div>
        <p>{selectedNode.summary}</p>
      </div>

      <div className="preview-footer">
        <span className="arch-local-badge">
          <i /> RUNS LOCALLY · OLLAMA + GEMMA 3:1B
        </span>
        <div className="preview-footer-actions">
          <button type="button" className="preview-expand-link" onClick={onExpand}>
            <Maximize2 size={12} /> Full architecture
          </button>
        </div>
      </div>
    </div>
  )
}
