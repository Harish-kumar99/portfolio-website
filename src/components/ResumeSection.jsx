import { ArrowUpRight, Download, FileText } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function ResumeSection({ resumeUrl }) {
  return (
    <section className="section resume-section" id="resume">
      <div className="resume-top-row">
        <SectionHeading
          eyebrow="CURRICULUM VITAE"
          title="Resume preview & download."
          description="One-page resume covering 4.5+ years of backend architecture, AWS cloud modernization, full-stack delivery, and hands-on Generative AI engineering."
        />

        <div className="resume-cta-group">
          <a
            className="button button-primary"
            href={resumeUrl}
            download="Harish_AI_Backend_FullStack_Engineer_Resume.pdf"
          >
            <Download size={16} /> Download Resume (PDF)
          </a>
          <a
            className="button button-secondary"
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open in new tab <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="resume-viewer-card">
        <div className="resume-viewer-bar">
          <div className="resume-file-meta">
            <span className="resume-file-icon">
              <FileText size={15} />
            </span>
            <div>
              <strong>Harish_AI_Backend_FullStack_Engineer_Resume.pdf</strong>
              <small>One-page PDF · Updated resume</small>
            </div>
          </div>

          <div className="resume-bar-actions">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="resume-bar-link"
            >
              Full view <ArrowUpRight size={13} />
            </a>
            <a
              href={resumeUrl}
              download="Harish_AI_Backend_FullStack_Engineer_Resume.pdf"
              className="resume-bar-download"
            >
              <Download size={13} /> Download
            </a>
          </div>
        </div>

        <div className="resume-frame-wrap">
          <iframe
            src={`${resumeUrl}#zoom=100&navpanes=0`}
            title="Harish AI-Focused Backend-Heavy Full Stack Engineer Resume"
            loading="lazy"
          />
        </div>

        <div className="resume-mobile-fallback">
          <p>
            On some mobile browsers, inline PDF previews open better in a dedicated viewer tab.
          </p>
          <div className="resume-fallback-actions">
            <a
              className="button button-primary"
              href={resumeUrl}
              download="Harish_AI_Backend_FullStack_Engineer_Resume.pdf"
            >
              <Download size={15} /> Download PDF
            </a>
            <a
              className="button button-secondary"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              View PDF <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
