import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  AtSign,
  Award,
  BookOpen,
  Check,
  Code2,
  Download,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  Target,
  X,
} from 'lucide-react'
import SectionHeading from './components/SectionHeading'
import Tag from './components/Tag'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ResumeSection from './components/ResumeSection'

const links = {
  github: 'https://github.com/Harish-kumar99',
  linkedin: 'https://www.linkedin.com/in/harish-0b61071aa/',
  medium: 'https://medium.com/@harishk271199',
  gfg: 'https://www.geeksforgeeks.org/profile/harishk271199',
  research: 'https://link.springer.com/chapter/10.1007/978-981-19-1724-0_8',
  email: 'mailto:harishk2711992@gmail.com',
  resume: `${import.meta.env.BASE_URL}Harish_AI_Backend_FullStack_Engineer_Resume.pdf`,
}

const articles = [
  {
    date: 'JUL 2026',
    category: 'AI & ENGINEERING',
    title: 'Secure AI Usage: What Every Developer Should Know',
    description:
      'Practical considerations for using AI tools without compromising security, privacy or engineering quality.',
    href: 'https://medium.com/@harishk271199/secure-ai-usage-what-every-developer-should-know-3f12fa3201bb',
  },
  {
    date: 'NOV 2025',
    category: 'AI & LLM ENGINEERING',
    title: 'JSON is costly. TOON is the future of AI-friendly, cost-efficient data formatting.',
    description:
      'An exploration of compact data representation and token efficiency in AI-assisted development workflows.',
    href: 'https://medium.com/@harishk271199/json-is-costly-toon-is-the-future-of-ai-friendly-cost-efficient-data-formatting-1199789dbf2c',
  },
  {
    date: 'APR 2024',
    category: 'NODE.JS',
    title: 'Hosting Your JavaScript Code for Free Without Any Cloud Knowledge',
    description:
      'A walkthrough of using RunKit as a hosted JavaScript environment for experimenting with Node.js code.',
    href: 'https://medium.com/@harishk271199/hosting-your-javascript-code-for-free-without-any-cloud-knowledge-5f6f0f567d4c',
  },
  {
    date: 'MAY 2023',
    category: 'ENGINEERING & BUSINESS',
    title: 'Harnessing the Power of Feedback: Driving Business Growth and Success',
    description:
      'Why feedback loops help organizations understand users and continuously improve their products.',
    href: 'https://medium.com/@harishk271199/harnessing-the-power-of-feedback-driving-business-growth-and-success-3e847858a9f9',
  },
  {
    date: 'MAY 2023',
    category: 'DATABASES',
    title: 'How to delete duplicate entries from SQL, Retaining One.',
    description:
      'A practical SQL example for identifying duplicate rows and retaining a single record.',
    href: 'https://medium.com/@harishk271199/how-to-delete-duplicate-entries-from-sql-retaining-one-619e44d7837b',
  },
]

const experiences = [
  {
    company: 'Suzuki Digital',
    role: 'Software Engineer',
    period: 'FEB 2026 — PRESENT',
    location: 'Gurugram, Haryana',
    current: true,
    intro:
      'Architecting and maintaining backend services, cloud infrastructure modernization, and data-security systems across enterprise applications.',
    bullets: [
      'Owned development and maintenance of the Data Privacy Vault, a standalone service for secure customer data storage and management, delivering backend enhancements, production fixes, and an idempotent data migration framework with checkpointing and retry-safe execution.',
      'Modernized AWS architecture by consolidating 25 Lambda functions into 5 ECS services, modularizing backend features and migrating API Gateway integrations to HTTP Proxy via VPC Link and Internal NLB — eliminating cold starts, reducing deployment overhead, and preserving existing API contracts.',
      'Delivered backend features and production fixes across enterprise workflows including search, data validation, file processing, third-party integrations, and configurable business logic.',
    ],
    stack: ['Node.js', 'TypeScript', 'AWS Lambda', 'Amazon ECS', 'API Gateway', 'VPC Link', 'Internal NLB'],
  },
  {
    company: 'Studio Graphene',
    role: 'Software Engineer',
    period: 'JUL 2022 — FEB 2026',
    location: 'Gurugram, Haryana',
    intro:
      'Led backend engineering, security hardening, and full-stack delivery for UK-focused enterprise platforms across multi-team engagements.',
    bullets: [
      'Led end-to-end backend development for UK-based enterprise platforms, designing relational and NoSQL schemas, building RESTful APIs, and implementing automated backend jobs.',
      'Led a 3-member engineering team in transforming a proof of concept into a production-ready, client-facing platform, achieving zero post-release incidents.',
      'Refactored legacy backend modules and optimized CI/CD pipelines, reducing deployment time and runtime latency by 30% while improving long-term maintainability.',
      'Implemented AWS Cognito authentication with multi-user access control and two-factor authentication (2FA) for secure enterprise user management.',
      'Developed a full-stack B2B admin and advisor portal with React frontend workflows, REST API integrations, LinkedIn connection uploads, Apollo API data enrichment, and AI-driven persona search.',
      'Built an Amazon Gift Card Reward System automating point redemption and user notification workflows, while resolving CI/CD bottlenecks, SAST/DAST vulnerabilities, and dependency risks.',
    ],
    stack: ['Node.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'React.js', 'AWS Cognito', 'CI/CD'],
  },
]

const recognitions = [
  {
    title: 'Go Getter Award',
    detail: 'Recognized for initiative and impactful engineering contributions across multiple projects.',
  },
  {
    title: '2nd Runner-up · Internal AI Hackathon',
    detail: 'Led a team to build an AI solution streamlining developer, QA, and project management workflows.',
  },
  {
    title: 'Technical Mentorship',
    detail: 'Conducted advanced Node.js knowledge-sharing sessions to strengthen backend engineering across the team.',
  },
]

const principles = [
  {
    icon: ShieldCheck,
    title: 'Build for reliability',
    body: 'Idempotent workflows, safe retries, clear API contracts, and predictable production behavior.',
  },
  {
    icon: Layers,
    title: 'Engineer for maintainability',
    body: 'Modular backend services, well-structured schemas, and pragmatic architecture that scales cleanly.',
  },
  {
    icon: Target,
    title: 'Own the full lifecycle',
    body: 'From technical design and security hardening through CI/CD delivery and production support.',
  },
]

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} />
    </a>
  )
}

function Header({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const nav = [
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Resume', '#resume'],
    ['Articles', '#writing'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ]

  return (
    <header className="site-header">
      <a href="#home" className="wordmark">
        HARISH<span>.</span>
      </a>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button
          type="button"
          className="icon-button theme-toggle"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <a className="header-cta" href="#contact">
          Let’s talk <ArrowUpRight size={14} />
        </a>
        <button
          type="button"
          className="icon-button menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" /> 4.5+ YEARS EXPERIENCE · DELHI NCR, INDIA
        </div>
        <p className="hero-kicker">AI-FOCUSED BACKEND-HEAVY FULL STACK SOFTWARE ENGINEER</p>
        <h1>
          Scalable backend systems<span className="accent">.</span>
          <br />
          Practical Generative AI<span className="accent">.</span>
        </h1>
        <p className="hero-description">
          I’m Harish — a software engineer with 4.5+ years of experience designing resilient backend
          architectures, REST APIs, and AWS cloud systems using <strong>Node.js</strong>,{' '}
          <strong>TypeScript</strong>, <strong>Python</strong>, and <strong>React.js</strong>, while
          actively building hands-on <strong>Generative AI</strong> and <strong>RAG</strong>{' '}
          workflows with local LLMs and embeddings.
        </p>
        <p className="hero-education">
          <GraduationCap size={15} /> B.Tech, Electronics & Communication Engineering <span>·</span>{' '}
          G. B. Pant Govt. Engineering College (GGSIPU) <span>·</span> 2022
        </p>
        <div className="hero-actions">
          <a
            className="button button-primary"
            href={links.resume}
            download="Harish_AI_Backend_FullStack_Engineer_Resume.pdf"
          >
            <Download size={16} /> Download resume
          </a>
          <a className="button button-secondary" href="#projects">
            Explore projects <ArrowDownRight size={16} />
          </a>
          <a className="button button-secondary" href="#resume">
            <FileText size={15} /> Preview resume
          </a>
        </div>
        <div className="hero-socials">
          <ExternalLink href={links.github}>
            <Github size={15} /> GitHub
          </ExternalLink>
          <ExternalLink href={links.linkedin}>
            <Linkedin size={15} /> LinkedIn
          </ExternalLink>
          <ExternalLink href={links.medium}>
            <BookOpen size={15} /> Medium
          </ExternalLink>
          <ExternalLink href={links.gfg}>GeeksforGeeks</ExternalLink>
          <ExternalLink href={links.research}>Research Publication</ExternalLink>
        </div>
      </div>

      <div className="hero-portrait-wrap">
        <div className="portrait-frame">
          <img src={`${import.meta.env.BASE_URL}harish-profile.webp`} alt="Portrait of Harish" />
        </div>
        <div className="portrait-caption">
          <span className="status-dot" />
          <div>
            <strong>Harish</strong>
            <small>AI-Focused Backend-Heavy Full Stack Engineer</small>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#skills">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </a>
    </section>
  )
}

function Metrics() {
  const items = [
    ['4.5+', 'YEARS EXPERIENCE'],
    ['30%', 'LATENCY & DEPLOY REDUCTION'],
    ['0', 'POST-RELEASE INCIDENTS'],
    ['640+', 'DSA PROBLEMS · TOP 20 GFG'],
  ]
  return (
    <div className="metrics-strip">
      {items.map(([value, label]) => (
        <div className="metric" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        eyebrow="ABOUT ME"
        title="Backend depth paired with modern AI engineering."
        description="Focused on the architecture behind reliable software — from API contracts, database design, and AWS cloud modernization to retrieval-augmented AI systems."
      />
      <div className="about-grid">
        <div className="about-text">
          <p className="large-copy">
            My foundation is in <span>Node.js, TypeScript, Python, and AWS</span> — building
            dependable backend systems that power real-world enterprise products.
          </p>
          <p>
            Across Suzuki Digital and Studio Graphene, I have owned standalone security services,
            consolidated serverless fleets into containerized ECS microservices, designed relational
            and NoSQL schemas, and led engineering teams from proof of concept to zero-incident
            production launches.
          </p>
          <p>
            Alongside my backend and full-stack experience, I am expanding into AI engineering with
            Python, building local RAG pipelines with document chunking, embeddings, vector search,
            and Ollama-hosted LLMs while keeping clear boundaries between production-proven skills
            and ongoing exploration.
          </p>
          <div className="about-links">
            <ExternalLink href={links.gfg}>GeeksforGeeks profile</ExternalLink>
            <ExternalLink href={links.research}>Springer research publication</ExternalLink>
          </div>
        </div>

        <div className="principles-card">
          <span className="eyebrow">ENGINEERING PRINCIPLES</span>
          {principles.map(({ icon: Icon, title, body }) => (
            <div className="principle" key={title}>
              <span className="principle-icon">
                <Icon size={16} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionHeading
        eyebrow="CAREER TRAJECTORY"
        title="Professional experience."
        description="4.5+ years delivering scalable backend architecture, AWS cloud migrations, security hardening, and full-stack enterprise platforms."
      />
      <div className="timeline">
        {experiences.map((job, index) => (
          <article className="experience-item" key={job.company}>
            <div className="timeline-rail">
              <span className={job.current ? 'timeline-dot active' : 'timeline-dot'} />
              {index !== experiences.length - 1 && <span className="timeline-line" />}
            </div>
            <div className="experience-content">
              <div className="experience-top">
                <div>
                  <span className="eyebrow">{job.period}</span>
                  <h3>{job.company}</h3>
                  <p className="role-line">
                    {job.role} <span>· {job.location}</span>
                  </p>
                </div>
                {job.current && (
                  <span className="current-label">
                    <i /> CURRENT ROLE
                  </span>
                )}
              </div>

              <p className="job-intro">{job.intro}</p>

              <ul className="experience-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="tag-list">
                {job.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="recognition-strip">
        <div className="recognition-head">
          <Award size={16} />
          <span className="eyebrow">RECOGNITION & LEADERSHIP HIGHLIGHTS</span>
        </div>
        <div className="recognition-grid">
          {recognitions.map((item) => (
            <div className="recognition-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Writing() {
  return (
    <section className="section writing-section" id="writing">
      <SectionHeading
        eyebrow="WRITING & PUBLICATIONS"
        title="Articles & research."
        description="Technical articles on AI engineering, efficient data formats, backend development, and published academic research."
      />
      <div className="article-list">
        {articles.map((article) => (
          <a
            className="article-row"
            href={article.href}
            target="_blank"
            rel="noreferrer"
            key={article.title}
          >
            <div className="article-main">
              <div className="article-meta">
                <span>{article.category}</span>
                <span>{article.date}</span>
              </div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
            </div>
            <ArrowUpRight className="article-arrow" size={20} />
          </a>
        ))}
      </div>

      <article className="research-card">
        <div className="research-icon">
          <BookOpen size={21} />
        </div>
        <div className="research-content">
          <span className="eyebrow">RESEARCH PUBLICATION · SPRINGER NATURE · 2022</span>
          <h3>Measuring Mental Health at Workplaces Using Machine Learning Techniques</h3>
          <p>
            Co-authored book chapter published in{' '}
            <em>Predictive Analytics of Psychological Disorders in Healthcare</em>, pages 157–175.
          </p>
          <ExternalLink href={links.research}>Read chapter on Springer</ExternalLink>
        </div>
      </article>
    </section>
  )
}

function Education() {
  const certs = [
    'AI Fluency Framework & Foundations',
    'Programming for Everybody (Getting Started with Python)',
    'Machine Learning and Deep Learning in Python',
    'C for Everyone: Programming Fundamentals',
    'Introduction to the Internet of Things and Embedded Systems',
  ]
  return (
    <section className="section education-section" id="education">
      <SectionHeading
        eyebrow="ACADEMIC BACKGROUND & CREDENTIALS"
        title="Education & certifications."
        description="Formal engineering degree, competitive problem-solving milestones, and continuous technical coursework."
      />
      <div className="education-grid">
        <article className="education-card">
          <div className="education-icon">
            <GraduationCap size={20} />
          </div>
          <span className="eyebrow">JULY 2018 — JULY 2022 · DELHI</span>
          <h3>Bachelor of Technology in Electronics & Communication Engineering</h3>
          <p>Guru Gobind Singh Indraprastha University (G. B. Pant Govt. Engineering College)</p>
          <ul className="compact-list">
            <li>Solved 640+ Data Structures & Algorithms problems on GeeksforGeeks</li>
            <li>Ranked in the Top 20 among 5,000+ university participants on GeeksforGeeks</li>
          </ul>
        </article>

        <article className="education-card">
          <div className="education-icon">
            <Code2 size={20} />
          </div>
          <span className="eyebrow">COURSES & CERTIFICATES</span>
          <h3>Continuous learning & AI foundations</h3>
          <div className="cert-list-stacked">
            {certs.map((cert) => (
              <span key={cert}>
                <Check size={14} />
                {cert}
              </span>
            ))}
          </div>
          <p className="cert-note">
            Certificate titles are transcribed from the supplied LinkedIn profile export.
          </p>
        </article>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <span className="eyebrow">OPEN TO BACKEND & AI ENGINEERING ROLES</span>
        <h2>
          Let’s build reliable
          <br />
          <span>systems together.</span>
        </h2>
        <p>
          Open to conversations about Backend Engineering, AI-Focused Full Stack roles, cloud
          architecture, and challenging system design problems.
        </p>
        <a className="button button-primary contact-button" href={links.email}>
          <Mail size={16} /> Get in touch <ArrowUpRight size={15} />
        </a>
        <div className="contact-details">
          <a href={links.email}>
            <AtSign size={15} /> harishk2711992@gmail.com
          </a>
          <a href="tel:+917011206655">+91 7011206655</a>
        </div>
        <div className="contact-socials">
          <ExternalLink href={links.linkedin}>
            <Linkedin size={15} /> LinkedIn
          </ExternalLink>
          <ExternalLink href={links.github}>
            <Github size={15} /> GitHub
          </ExternalLink>
          <ExternalLink href={links.medium}>
            <BookOpen size={15} /> Medium
          </ExternalLink>
          <ExternalLink href={links.gfg}>GeeksforGeeks</ExternalLink>
          <ExternalLink href={links.research}>Research Publication</ExternalLink>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="wordmark">
        HARISH<span>.</span>
      </a>
      <span>AI-Focused Backend-Heavy Full Stack Engineer</span>
      <a href="#home">BACK TO TOP ↑</a>
      <span>© {new Date().getFullYear()} HARISH</span>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState('light')

  return (
    <div className={`app theme-${theme}`}>
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <Metrics />
        <SkillsSection />
        <ProjectsSection githubUrl={links.github} />
        <About />
        <Experience />
        <ResumeSection resumeUrl={links.resume} />
        <Writing />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
