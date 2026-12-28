import {
  Activity,
  Bot,
  Boxes,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Layers,
  Network,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'

const brandColors = {
  'Node.js': '#5FA04E',
  'Express.js': '#94A3B8',
  NestJS: '#E0234E',
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Python: '#3776AB',
  SQL: '#38BDF8',
  C: '#A8B9CC',
  'C++': '#00599C',
  'React.js': '#61DAFB',
  HTML: '#E34F26',
  CSS: '#1572B6',
  'Tailwind CSS': '#06B6D4',
  PostgreSQL: '#4169E1',
  MySQL: '#4479A1',
  MongoDB: '#47A248',
  DynamoDB: '#4053D6',
  Redis: '#FF4438',
  Elasticsearch: '#00BFB3',
  'AWS Lambda': '#FF9900',
  'Amazon ECS': '#FF9900',
  EC2: '#FF9900',
  'API Gateway': '#FF4F8B',
  'VPC Link': '#38BDF8',
  RDS: '#527FFF',
  S3: '#569A31',
  CloudWatch: '#FF4F8B',
  Docker: '#2496ED',
  'CI/CD': '#38BDF8',
  CodeBuild: '#3B82F6',
  CodePipeline: '#3B82F6',
  'Generative AI': '#22D3EE',
  LLMs: '#38BDF8',
  RAG: '#0EA5E9',
  Embeddings: '#6366F1',
  'Vector Search': '#38BDF8',
  Ollama: '#E2E8F0',
  Gemma: '#60A5FA',
  OpenAI: '#10A37F',
  Claude: '#D97757',
  Gemini: '#4E8DF5',
  ChromaDB: '#F59E0B',
  Jest: '#C21325',
  Mocha: '#8D6748',
  Chai: '#A30701',
  Swagger: '#85EA2D',
  Postman: '#FF6C37',
  Sentry: '#FB4226',
  Git: '#F05032',
  Bitbucket: '#0052CC',
  Cursor: '#38BDF8',
  'GitHub Copilot': '#94A3B8',
  'REST APIs': '#38BDF8',
  TypeORM: '#FE0803',
}

function SvgMark({ name, color }) {
  switch (name) {
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z" stroke={color} strokeWidth="1.8" />
          <path d="M9.5 15V9l5 6V9" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8" />
          <path d="M7.5 10.5h5M10 10.5V17M17.2 11.4c-.5-.5-1.2-.8-2-.8-1.1 0-1.9.6-1.9 1.5 0 2 4 1.2 4 3.4 0 1-.9 1.6-2.1 1.6-1 0-1.8-.3-2.4-.9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8" />
          <path d="M10.5 10.5v5c0 1-.6 1.6-1.6 1.6-.7 0-1.2-.3-1.5-.8M17 11.4c-.5-.5-1.1-.8-1.9-.8-1 0-1.7.6-1.7 1.4 0 1.9 3.8 1.1 3.8 3.3 0 1-.8 1.7-2 1.7-.9 0-1.7-.3-2.2-.9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M12 3.5c-3 0-3.5 1.3-3.5 2.7v2h3.7v.9H7c-1.8 0-3.3 1.1-3.3 3.4 0 2.3 1.4 3.5 3.3 3.5h1.5v-1.9c0-1.8 1.4-3.1 3.2-3.1h3.5c1.3 0 2.3-1 2.3-2.3V6.2c0-1.5-1.3-2.7-5.5-2.7Z" stroke={color} strokeWidth="1.6" />
          <path d="M12 20.5c3 0 3.5-1.3 3.5-2.7v-2h-3.7v-.9H17c1.8 0 3.3-1.1 3.3-3.4 0-2.3-1.4-3.5-3.3-3.5h-1.5v1.9c0 1.8-1.4 3.1-3.2 3.1H8.8c-1.3 0-2.3 1-2.3 2.3v2.5c0 1.5 1.3 2.7 5.5 2.7Z" stroke="#F7DF1E" strokeWidth="1.4" opacity="0.85" />
        </svg>
      )
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill={color} />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke={color} strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke={color} strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke={color} strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M4 13.5h15.5c-.4 3.5-3.1 6-7.4 6-4.7 0-8-2.4-8.1-6Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7 10.5h2.5v3H7zm3.5 0H13v3h-2.5zm3.5 0h2.5v3H14zm-3.5-3.5H13v3.5h-2.5z" stroke={color} strokeWidth="1.4" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M6.5 10.2C7.3 7 9.4 5.5 12 5.5c3.4 0 4 2.5 5.7 3 1.2.3 2.2-.1 3-1-.8 3.2-2.9 4.7-5.5 4.7-3.4 0-4-2.5-5.7-3-1.2-.3-2.2.1-3 1Zm-3.2 6.5c.8-3.2 2.9-4.7 5.5-4.7 3.4 0 4 2.5 5.7 3 1.2.3 2.2-.1 3-1-.8 3.2-2.9 4.7-5.5 4.7-3.4 0-4-2.5-5.7-3-1.2-.3-2.2.1-3 1Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M12 3c3.5 3.6 5 6.8 5 10.2 0 3.2-2.1 5.6-5 7.3-2.9-1.7-5-4.1-5-7.3C7 9.8 8.5 6.6 12 3Z" stroke={color} strokeWidth="1.7" />
          <path d="M12 8v13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="7" rx="6.5" ry="3" stroke={color} strokeWidth="1.6" />
          <path d="M5.5 7v10c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3V7" stroke={color} strokeWidth="1.6" />
          <path d="M5.5 12c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3" stroke={color} strokeWidth="1.4" />
        </svg>
      )
    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="m12 4 8 3.5-8 3.5-8-3.5L12 4Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m4 12 8 3.5 8-3.5M4 16.5 12 20l8-3.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'OpenAI':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M12 6.5v11M7.2 9.2l9.6 5.6M16.8 9.2l-9.6 5.6" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'Gemini':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M12 3c.6 5 4 8.4 9 9-5 .6-8.4 4-9 9-.6-5-4-8.4-9-9 5-.6 8.4-4 9-9Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      )
    case 'Ollama':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M8.5 7.5 7 4l3 2a5.5 5.5 0 0 1 4 0l3-2-1.5 3.5a5.5 5.5 0 0 1 2 4.3V15a5.5 5.5 0 0 1-11 0v-3.2a5.5 5.5 0 0 1 2-4.3Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="10" cy="12" r="1" fill={color} />
          <circle cx="14" cy="12" r="1" fill={color} />
        </svg>
      )
    default:
      return null
  }
}

export default function TechIcon({ name }) {
  const color = brandColors[name] || 'var(--accent)'
  const customMark = SvgMark({ name, color })
  if (customMark) {
    return (
      <span className="tech-icon-wrap" style={{ '--icon-color': color }}>
        {customMark}
      </span>
    )
  }

  let Icon = Code2
  if (['AWS Lambda', 'Amazon ECS', 'EC2', 'API Gateway', 'VPC Link', 'RDS', 'S3', 'CloudWatch'].includes(name)) {
    Icon = Cloud
  } else if (['MySQL', 'DynamoDB', 'ChromaDB'].includes(name)) {
    Icon = Database
  } else if (['Elasticsearch', 'Vector Search'].includes(name)) {
    Icon = Search
  } else if (['Generative AI', 'LLMs', 'Gemma', 'Claude'].includes(name)) {
    Icon = BrainCircuit
  } else if (['RAG', 'Embeddings'].includes(name)) {
    Icon = Sparkles
  } else if (['Express.js', 'NestJS', 'REST APIs', 'TypeORM'].includes(name)) {
    Icon = Server
  } else if (['Git', 'Bitbucket'].includes(name)) {
    Icon = GitBranch
  } else if (['CI/CD', 'CodeBuild', 'CodePipeline'].includes(name)) {
    Icon = Workflow
  } else if (['Jest', 'Mocha', 'Chai'].includes(name)) {
    Icon = FlaskConical
  } else if (['Sentry'].includes(name)) {
    Icon = Activity
  } else if (['Cursor', 'GitHub Copilot'].includes(name)) {
    Icon = Bot
  } else if (['Swagger', 'Postman'].includes(name)) {
    Icon = Terminal
  } else if (['HTML', 'CSS'].includes(name)) {
    Icon = FileCode2
  } else if (['SQL', 'C', 'C++'].includes(name)) {
    Icon = Cpu
  }

  return (
    <span className="tech-icon-wrap" style={{ '--icon-color': color }}>
      <Icon size={14} strokeWidth={1.9} />
    </span>
  )
}

export const categoryIcons = {
  backend: Server,
  frontend: Layers,
  languages: FileCode2,
  databases: Database,
  cloud: Cloud,
  genai: BrainCircuit,
  tools: Terminal,
  exploring: FlaskConical,
  security: ShieldCheck,
  architecture: Network,
  containers: Boxes,
  verified: CheckCircle2,
}
