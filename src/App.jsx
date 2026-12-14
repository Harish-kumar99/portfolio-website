import { useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, AtSign, Award,
  BookOpen, BriefcaseBusiness, Check, Code2, Download,
  Github, GraduationCap, Linkedin, Mail, Menu, Moon, Sun, X,
} from 'lucide-react'
import SectionHeading from './components/SectionHeading'
import Tag from './components/Tag'
import ProjectsSection from './components/ProjectsSection'

const links = {
  github: 'https://github.com/Harish-kumar99',
  linkedin: 'https://www.linkedin.com/in/harish-0b61071aa/',
  medium: 'https://medium.com/@harishk271199',
  gfg: 'https://www.geeksforgeeks.org/profile/harishk271199',
  research: 'https://link.springer.com/chapter/10.1007/978-981-19-1724-0_8',
  email: 'mailto:harishk2711992@gmail.com',
  resume: `${import.meta.env.BASE_URL}Harish_Kumar_Resume.pdf`,
}

const articles = [
  {
    date: 'JUL 2026', category: 'AI & ENGINEERING', title: 'Secure AI Usage: What Every Developer Should Know',
    description: 'Practical considerations for using AI tools without compromising security, privacy or engineering quality.',
    href: 'https://medium.com/@harishk271199/secure-ai-usage-what-every-developer-should-know-3f12fa3201bb',
  },
  {
    date: 'NOV 2025', category: 'AI & LLM ENGINEERING', title: 'JSON is costly. TOON is the future of AI-friendly, cost-efficient data formatting.',
    description: 'An exploration of compact data representation and token efficiency in AI-assisted development workflows.',
    href: 'https://medium.com/@harishk271199/json-is-costly-toon-is-the-future-of-ai-friendly-cost-efficient-data-formatting-1199789dbf2c',
  },
  {
    date: 'APR 2024', category: 'NODE.JS', title: 'Hosting Your JavaScript Code for Free Without Any Cloud Knowledge',
    description: 'A walkthrough of using RunKit as a hosted JavaScript environment for experimenting with Node.js code.',
    href: 'https://medium.com/@harishk271199/hosting-your-javascript-code-for-free-without-any-cloud-knowledge-5f6f0f567d4c',
  },
  {
    date: 'MAY 2023', category: 'ENGINEERING & BUSINESS', title: 'Harnessing the Power of Feedback: Driving Business Growth and Success',
    description: 'Why feedback loops help organizations understand users and continuously improve their products.',
    href: 'https://medium.com/@harishk271199/harnessing-the-power-of-feedback-driving-business-growth-and-success-3e847858a9f9',
  },
  {
    date: 'MAY 2023', category: 'DATABASES', title: 'How to delete duplicate entries from SQL, Retaining One.',
    description: 'A practical SQL example for identifying duplicate rows and retaining a single record.',
    href: 'https://medium.com/@harishk271199/how-to-delete-duplicate-entries-from-sql-retaining-one-619e44d7837b',
  },
]

const skillGroups = [
  { title: 'Backend development', icon: Code2, items: ['Node.js', 'TypeScript', 'JavaScript', 'NestJS', 'Express.js', 'REST APIs', 'TypeORM'] },
  { title: 'Databases, caching & search', icon: BriefcaseBusiness, items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Redis', 'Elasticsearch'] },
  { title: 'Cloud & infrastructure', icon: Code2, items: ['AWS Lambda', 'Amazon ECS', 'EC2', 'API Gateway', 'VPC Link', 'RDS', 'S3', 'CloudWatch'] },
  { title: 'Frontend development', icon: Code2, items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Testing & delivery', icon: Check, items: ['Jest', 'Mocha', 'Chai', 'Swagger', 'Postman', 'CI/CD', 'CodeBuild', 'CodePipeline'] },
  { title: 'Tools & AI-assisted development', icon: Code2, items: ['Git', 'Bitbucket', 'Sentry', 'VS Code', 'Cursor', 'Kiro', 'Antigravity', 'GitHub Copilot'] },
]

const experiences = [
  {
    company: 'Suzuki Digital', role: 'Software Engineer', period: 'FEB 2026 — PRESENT', location: 'Gurugram, India', current: true,
    intro: 'Working across backend services, cloud architecture and enterprise application workflows.',
    bullets: [
      'Owned development and maintenance of the Data Privacy Vault, a standalone service for secure customer data storage and management.',
      'Delivered an idempotent data migration framework with checkpointing and retry-safe execution.',
      'Modernized AWS architecture by consolidating 25 Lambda functions into 5 ECS services.',
      'Migrated API Gateway integrations to HTTP Proxy via VPC Link and Internal NLB, eliminating cold starts and reducing deployment overhead while preserving API contracts.',
      'Delivered production fixes and backend features across search, data validation, file processing and third-party integrations.',
    ],
    stack: ['Node.js', 'AWS Lambda', 'ECS', 'API Gateway', 'VPC Link'],
  },
  {
    company: 'Studio Graphene', role: 'Software Engineer', period: 'JUL 2022 — FEB 2026', location: 'Gurugram, India',
    intro: 'Built and maintained UK-focused enterprise platforms, working across backend architecture, integrations and full-stack delivery.',
    bullets: [
      'Led end-to-end backend development, designing database schemas, building REST APIs and implementing automated backend jobs.',
      'Led a 3-member engineering team in taking a proof of concept to a production-ready, client-facing platform with zero post-release incidents.',
      'Refactored legacy backend modules and optimized CI/CD pipelines, reducing deployment time and runtime latency by 30%.',
      'Implemented AWS Cognito authentication with multi-user access control and two-factor authentication.',
      'Built a B2B admin and advisor portal with frontend workflows, REST API integrations, LinkedIn connection uploads, Apollo API enrichment and AI-driven persona search.',
      'Built an Amazon Gift Card Reward System to automate point redemption and user notification workflows; also addressed SAST/DAST and dependency risks.',
    ],
    stack: ['Node.js', 'TypeScript', 'AWS', 'Cognito', 'PostgreSQL', 'React.js', 'CI/CD'],
  },
]

const work = [
  {
    number: '01', type: 'BACKEND & CLOUD ARCHITECTURE', title: 'AWS service modernization',
    description: 'Modernized a production backend by consolidating 25 Lambda functions into 5 ECS services and moving API Gateway integrations to HTTP Proxy through VPC Link and an Internal Network Load Balancer.',
    outcome: 'Eliminated cold starts and reduced deployment overhead while maintaining existing API contracts.',
    tags: ['AWS Lambda', 'ECS', 'API Gateway', 'VPC Link', 'Internal NLB'], confidential: true,
  },
  {
    number: '02', type: 'DATA ENGINEERING & RELIABILITY', title: 'Data Privacy Vault & migration framework',
    description: 'Owned enhancements to a standalone service for secure customer data storage and management, including a migration framework designed around checkpoints and safe retries.',
    outcome: 'Idempotent execution with checkpointing and retry-safe migration behaviour.',
    tags: ['Node.js', 'TypeScript', 'AWS', 'Data migration'], confidential: true,
  },
  {
    number: '03', type: 'ENTERPRISE PLATFORM', title: 'B2B admin & advisor platform',
    description: 'Helped build a full-stack enterprise portal with backend services, frontend workflows, third-party data enrichment and AI-driven persona search.',
    outcome: 'Led a 3-member team to move a proof of concept into production with zero post-release incidents.',
    tags: ['Node.js', 'REST APIs', 'React.js', 'Apollo API', 'AWS Cognito'], confidential: true,
  },
  {
    number: '04', type: 'DEVELOPER LEARNING', title: 'Node.js Event Loop Playground',
    description: 'A public GitHub repository focused on exploring Node.js event-loop behaviour.',
    outcome: 'Public learning repository.',
    tags: ['Node.js', 'JavaScript'], href: 'https://github.com/Harish-kumar99/node_event_loop_playground',
  },
]

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={14} /></a>
}

function Header({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const nav = [['Projects', '#projects'], ['Bio', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Articles', '#writing'], ['Work', '#work'], ['Learning', '#education'], ['Contact', '#contact']]
  return (
    <header className="site-header">
      <a href="#home" className="wordmark">HARISH<span>.</span></a>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
        <button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="availability"><span className="status-dot" /> SOFTWARE ENGINEER · DELHI NCR, INDIA</div>
        <p className="hero-kicker">BACKEND-FOCUSED FULL-STACK ENGINEER</p>
        <h1>Building reliable systems<span className="accent">.</span><br />Solving real problems<span className="accent">.</span></h1>
        <p className="hero-description">I’m Harish — a software engineer with 4.5+ years of experience building backend services, APIs, cloud infrastructure and full-stack applications, with a focus on reliability, maintainability and performance.</p>
        <p className="hero-education"><GraduationCap size={15} /> B.Tech, Electronics & Communication Engineering <span>·</span> G. B. Pant Govt. Engineering College <span>·</span> 2022</p>
        <div className="hero-actions">
          <a className="button button-primary" href={links.resume} download="Harish_Kumar_Resume.pdf"><Download size={16} /> Download resume</a>
          <a className="button button-secondary" href="#experience">View experience <ArrowDownRight size={16} /></a>
        </div>
        <div className="hero-socials">
          <ExternalLink href={links.github}><Github size={15} /> GitHub</ExternalLink>
          <ExternalLink href={links.linkedin}><Linkedin size={15} /> LinkedIn</ExternalLink>
          <ExternalLink href={links.medium}><BookOpen size={15} /> Medium</ExternalLink>
        </div>
      </div>
      <div className="hero-portrait-wrap">
        <div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}harish-profile.webp`} alt="Portrait of Harish" /></div>
        <div className="portrait-caption"><span className="status-dot" /><div><strong>Harish</strong><small>Backend-focused software engineer</small></div></div>
        <div className="portrait-note"><Code2 size={15} /> BUILDING BACKEND SYSTEMS</div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  )
}

function Metrics() {
  const items = [['4.5+', 'YEARS EXPERIENCE'], ['640+', 'DSA PROBLEMS SOLVED'], ['30%', 'DEPLOYMENT & LATENCY IMPROVEMENT'], ['TOP 20', 'GFG UNIVERSITY RANKING']]
  return <div className="metrics-strip">{items.map(([value, label]) => <div className="metric" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering with ownership and intent." description="I enjoy working on the parts of software that make products dependable — from API design and data modelling to cloud infrastructure and production reliability." />
      <div className="about-grid">
        <div className="about-text">
          <p className="large-copy">My core experience is in <span>Node.js, TypeScript and AWS</span>, building backend systems and integrating services that support real business workflows.</p>
          <p>Across Suzuki Digital and Studio Graphene, I have worked on enterprise applications, backend modernization, database solutions, authentication, third-party integrations and production issue resolution. I value clear interfaces, safe migrations, maintainable code and thoughtful engineering trade-offs.</p>
          <p>I also enjoy sharing knowledge with teams, exploring AI-assisted development responsibly and continuously strengthening my understanding of system design and distributed systems.</p>
          <div className="about-links"><ExternalLink href={links.gfg}>GeeksforGeeks profile</ExternalLink><ExternalLink href={links.research}>Research publication</ExternalLink></div>
        </div>
        <div className="principles-card">
          <span className="eyebrow">HOW I APPROACH ENGINEERING</span>
          {[
            ['01', 'Build for reliability', 'Safe retries, clear contracts and predictable production behaviour.'],
            ['02', 'Keep systems maintainable', 'Modular services, readable code and practical architecture.'],
            ['03', 'Own the outcome', 'From understanding requirements through delivery and production fixes.'],
          ].map(([n, title, body]) => <div className="principle" key={n}><span>{n}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading eyebrow="TOOLS OF THE TRADE" title="Technical skills." description="A practical toolkit built through professional delivery, production support and continuous learning." />
      <div className="skills-grid">{skillGroups.map(({ title, icon: Icon, items }) => <div className="skill-card" key={title}><div className="skill-card-title"><Icon size={17} /><h3>{title}</h3></div><div className="tag-list">{items.map(item => <Tag key={item}>{item}</Tag>)}</div></div>)}</div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionHeading eyebrow="WHERE I’VE WORKED" title="Professional experience." description="Building, improving and supporting software across enterprise product environments." />
      <div className="timeline">{experiences.map((job, index) => <article className="experience-item" key={job.company}>
        <div className="timeline-rail"><span className={job.current ? 'timeline-dot active' : 'timeline-dot'} />{index !== experiences.length - 1 && <span className="timeline-line" />}</div>
        <div className="experience-content">
          <div className="experience-top"><div><span className="eyebrow">{job.period}</span><h3>{job.company}</h3><p className="role-line">{job.role} <span>· {job.location}</span></p></div>{job.current && <span className="current-label"><i /> CURRENT</span>}</div>
          <p className="job-intro">{job.intro}</p>
          <div className="achievement-paragraphs">{job.bullets.map((b, i) => <p key={b}><span>{String(i + 1).padStart(2, '0')}</span>{b}</p>)}</div>
          <div className="tag-list">{job.stack.map(t => <Tag key={t}>{t}</Tag>)}</div>
        </div>
      </article>)}</div>
    </section>
  )
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <SectionHeading eyebrow="SELECTED ENGINEERING WORK" title="Problems solved in production." description="A selection of professional contributions and public learning work. Client work is intentionally anonymized; no confidential source code or client details are exposed." />
      <div className="work-grid">{work.map(item => <article className="work-card" key={item.number}>
        <div className="work-card-top"><span className="work-number">{item.number}</span><span className="work-type">{item.type}</span></div>
        <h3>{item.title}</h3><p>{item.description}</p>
        <div className="work-outcome"><span>ENGINEERING OUTCOME</span><p>{item.outcome}</p></div>
        <div className="tag-list">{item.tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
        {item.confidential ? <span className="confidential-note">Professional work · Details generalized</span> : <ExternalLink href={item.href} className="work-link">View repository</ExternalLink>}
      </article>)}</div>
      <div className="github-callout"><div><span className="eyebrow">MORE CODE & EXPERIMENTS</span><h3>Explore my GitHub repositories.</h3><p>Practice projects, technical explorations and learning repositories.</p></div><a className="button button-secondary" href={links.github} target="_blank" rel="noreferrer"><Github size={16} /> Visit GitHub <ArrowUpRight size={15} /></a></div>
    </section>
  )
}

function Writing() {
  return (
    <section className="section writing-section" id="writing">
      <SectionHeading eyebrow="IDEAS, NOTES & KNOWLEDGE SHARING" title="Writing & publications." description="Articles on backend development, data, AI-assisted workflows and engineering practices." />
      <div className="article-list">{articles.map((article, index) => <a className="article-row" href={article.href} target="_blank" rel="noreferrer" key={article.title}>
        <span className="article-index">0{index + 1}</span><div className="article-main"><div className="article-meta"><span>{article.category}</span><span>{article.date}</span></div><h3>{article.title}</h3><p>{article.description}</p></div><ArrowUpRight className="article-arrow" size={20} />
      </a>)}</div>
      <article className="research-card"><div className="research-icon"><BookOpen size={21} /></div><div className="research-content"><span className="eyebrow">RESEARCH PUBLICATION · SPRINGER NATURE · 2022</span><h3>Measuring Mental Health at Workplaces Using Machine Learning Techniques</h3><p>Book chapter in <em>Predictive Analytics of Psychological Disorders in Healthcare</em>, pages 157–175. Co-authored research publication.</p><ExternalLink href={links.research}>Read chapter on Springer</ExternalLink></div></article>
    </section>
  )
}

function Education() {
  const certs = ['AI Fluency Framework & Foundations', 'Programming for Everybody (Getting Started with Python)', 'Machine Learning and Deep Learning in Python', 'C for Everyone: Programming Fundamentals', 'Introduction to the Internet of Things and Embedded Systems']
  return (
    <section className="section education-section" id="education">
      <SectionHeading eyebrow="CONTINUOUS LEARNING" title="Courses & certificates." description="A selection of courses and learning credentials listed in my professional profile." />
      <div className="certifications certifications-standalone"><span className="eyebrow">COURSES & CERTIFICATES</span><div className="cert-list">{certs.map(cert => <span key={cert}><Check size={14} />{cert}</span>)}</div><p className="cert-note">Certificate titles are transcribed from the supplied LinkedIn profile export; individual issuing organizations and completion dates were not available in that export.</p></div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner"><span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let’s build something<br /><span>meaningful.</span></h2><p>I’m open to conversations about backend engineering, full-stack development and opportunities to solve challenging engineering problems.</p>
        <a className="button button-primary contact-button" href={links.email}><Mail size={16} /> Get in touch <ArrowUpRight size={15} /></a>
        <div className="contact-details"><a href={links.email}><AtSign size={15} /> harishk2711992@gmail.com</a><a href="tel:+917011206655">+91 7011206655</a></div>
        <div className="contact-socials"><ExternalLink href={links.linkedin}><Linkedin size={15} /> LinkedIn</ExternalLink><ExternalLink href={links.github}><Github size={15} /> GitHub</ExternalLink><ExternalLink href={links.medium}><BookOpen size={15} /> Medium</ExternalLink><ExternalLink href={links.gfg}>GeeksforGeeks</ExternalLink></div>
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="footer"><a href="#home" className="wordmark">HARISH<span>.</span></a><span>Designed & built with care.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} HARISH</span></footer>
}

export default function App() {
  const [theme, setTheme] = useState('dark')
  return <div className={`app theme-${theme}`}><Header theme={theme} setTheme={setTheme} /><main><Hero /><Metrics /><ProjectsSection /><About /><Skills /><Experience /><Writing /><Work /><Education /><Contact /></main><Footer /></div>
}
