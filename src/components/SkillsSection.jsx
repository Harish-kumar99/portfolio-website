import { useState } from 'react'
import SectionHeading from './SectionHeading'
import TechIcon, { categoryIcons } from './TechIcon'

const skillGroups = [
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, microservices & enterprise server architecture',
    icon: categoryIcons.backend,
    items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'TypeORM'],
  },
  {
    id: 'databases',
    title: 'Databases & Search',
    subtitle: 'Relational, NoSQL, caching & full-text indexing',
    icon: categoryIcons.databases,
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Redis', 'Elasticsearch'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'AWS serverless, containers, networking & pipelines',
    icon: categoryIcons.cloud,
    items: [
      'AWS Lambda',
      'Amazon ECS',
      'EC2',
      'API Gateway',
      'VPC Link',
      'RDS',
      'S3',
      'CloudWatch',
      'Docker',
      'CI/CD',
      'CodeBuild',
      'CodePipeline',
    ],
  },
  {
    id: 'genai',
    title: 'GenAI & LLMs',
    subtitle: 'Hands-on AI workflows, retrieval pipelines & model integrations',
    icon: categoryIcons.genai,
    items: [
      'Generative AI',
      'LLMs',
      'RAG',
      'Embeddings',
      'Vector Search',
      'Ollama',
      'Gemma',
      'OpenAI',
      'Claude',
      'Gemini',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core production & scripting languages',
    icon: categoryIcons.languages,
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C', 'C++'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive web interfaces & component engineering',
    icon: categoryIcons.frontend,
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Testing, API tooling, observability & AI-assisted workflows',
    icon: categoryIcons.tools,
    items: [
      'Jest',
      'Mocha',
      'Chai',
      'Swagger',
      'Postman',
      'Sentry',
      'Git',
      'Bitbucket',
      'Cursor',
      'GitHub Copilot',
    ],
  },
]

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleGroups =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeFilter)

  return (
    <section className="section skills-section" id="skills">
      <SectionHeading
        eyebrow="TECHNICAL TOOLKIT"
        title="Skills across backend, cloud, full-stack & GenAI."
        description="4.5+ years of production engineering with Node.js, TypeScript and AWS, complemented by hands-on Generative AI and Python RAG systems."
      />

      <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by domain">
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'all'}
          className={`filter-pill ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Domains
        </button>
        {skillGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={activeFilter === group.id}
            className={`filter-pill ${activeFilter === group.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(group.id)}
          >
            {group.title}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {visibleGroups.map(({ id, title, subtitle, icon: Icon, items }) => (
          <article className="skill-card" key={id}>
            <div className="skill-card-head">
              <div className="skill-card-title">
                <span className="skill-card-icon">
                  <Icon size={16} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{subtitle}</p>
                </div>
              </div>
              <span className="skill-count">{items.length}</span>
            </div>

            <div className="skill-chip-list">
              {items.map((item) => (
                <span className="skill-chip" key={item}>
                  <TechIcon name={item} />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
