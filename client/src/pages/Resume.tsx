import React from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';
import { useNpmDownloads } from '../hooks/useNpmDownloads';

interface ResumeProps {
  onNavigate: (id: string, path: string) => void;
}

export const Resume: React.FC<ResumeProps> = ({ onNavigate }) => {
  const purgeportDownloads = useNpmDownloads('purgeport');
  return (
    <div className="wrap">
      <header className="page-header">
        <div className="page-header-title">
          <SplitText tag="h1" text="Resume" className="page-title" delay={150} />
        </div>
        <div className="page-header-meta">
          <span className="page-label block">Curriculum Vitae</span>
          <span className="page-note block mt-1">Updated 2026</span>
        </div>
      </header>

      {/* Manual Spec Header Box */}
      <motion.div
        className="border border-[var(--rule)] p-6 sm:p-8 bg-[var(--panel)] mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        initial={{ opacity: 0, y: 16, clipPath: 'inset(0 0 100% 0)' }}
        animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <div>
          <span className="page-label block">
            Curriculum vitae
          </span>
          <p className="font-serif text-[length:var(--text-stat)] leading-[1.08] text-[var(--ink)] mt-2">
            Rishabh Sharma
          </p>
          <p className="page-note mt-2">
            Backend engineer · Final-year B.Tech CSE (AI &amp; ML) · Lucknow, India
          </p>
        </div>

        <a
          href="https://drive.google.com/file/d/1_TSEuYMucfqFTDUs2-YR2tvL9uXo5ZBh/view"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-btn whitespace-nowrap"
        >
          Download PDF <span className="arrow-ur" aria-hidden="true">↗</span>
        </a>
      </motion.div>

      <div className="items">
        {/* Synopsis */}
        <motion.article
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label">Synopsis</p>
          <div className="body">
            <p className="!mt-0 !text-[var(--ink)] font-serif !text-[clamp(1.35rem,2.2vw,2.1rem)] !leading-[1.3]">
              Backend engineer building APIs, caching layers, and LLM pipelines in Node.js, TypeScript, Redis, and Docker.
            </p>
          </div>
        </motion.article>

        {/* Education */}
        <motion.article
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        >
          <p className="meta">2023 - Present<br />Lucknow, India</p>
          <div className="body">
            <h3>School of Management Sciences (SMS)</h3>
            <p className="font-medium !text-[var(--ink)]">
              Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering (AI &amp; ML)
            </p>
            <p>
              Final-year undergraduate. Focused on distributed systems, operating systems, networking, database indexing, and machine learning pipelines.
            </p>
          </div>
        </motion.article>

        {/* Technical Competencies */}
        <motion.article
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <p className="label">Capabilities</p>
          <div className="body space-y-5">
            <div>
              <span className="page-label block">
                Languages &amp; Runtimes
              </span>
              <p className="!text-[var(--ink)] !mt-1">
                Node.js (v18+), Bun, TypeScript, JavaScript (ESM), Python 3.12, C++, POSIX Shell
              </p>
            </div>

            <div>
              <span className="page-label block">
                Backend Frameworks &amp; Protocols
              </span>
              <p className="!text-[var(--ink)] !mt-1">
                Express.js v5, FastAPI, REST APIs, Server-Sent Events (SSE), WebSockets, Zod, JSON Schema, JWT, RBAC
              </p>
            </div>

            <div>
              <span className="page-label block">
                Databases &amp; Distributed Caching
              </span>
              <p className="!text-[var(--ink)] !mt-1">
                Upstash Redis, MongoDB Atlas (Mongoose &amp; 2dsphere indexing), MySQL, Cloudflare R2
              </p>
            </div>

            <div>
              <span className="page-label block">
                AI Pipelines &amp; Retrieval
              </span>
              <p className="!text-[var(--ink)] !mt-1">
                Groq LPU (GPT-OSS-120B), Google Gemini Flash, Ollama (Gemma 4-bit Quantized), Sarvam 30B, Qwen3 Embeddings, Dual-Path Vector RAG
              </p>
            </div>

            <div>
              <span className="page-label block">
                Infrastructure &amp; DevOps
              </span>
              <p className="!text-[var(--ink)] !mt-1">
                Docker, Docker Compose, AWS EC2, Linux /proc &amp; POSIX Signals, GitHub Actions CI/CD, npm CLI Packaging, Cloudflare Pages
              </p>
            </div>
          </div>
        </motion.article>

        {/* Career Experience */}
        <motion.article
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <p className="label">History</p>
          <div className="body space-y-7 max-w-[58ch]">
            <div>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <span className="font-serif text-[clamp(1.35rem,2vw,1.9rem)] text-[var(--ink)]">foundertruth</span>
                <span className="page-note">Jul 2026 – Oct 2026</span>
              </div>
              <p className="page-label !mt-1">Software Engineering Intern</p>
              <p className="!mt-2">
                Engineered async R2 ingestion pipeline, 4096-D vector embedding with Qwen3-Embedding-8B, dual-path RAG, Groq schema-enforced inference, and HttpOnly JWT auth.
              </p>
            </div>

            <div>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <span className="font-serif text-[clamp(1.35rem,2vw,1.9rem)] text-[var(--ink)]">RevLabz Solutions</span>
                <span className="page-note">Nov 2025 – Feb 2026</span>
              </div>
              <p className="page-label !mt-1">MERN Developer Intern</p>
              <p className="!mt-2">
                Constructed full backend for B2B outreach platform: 15+ REST endpoints, Google &amp; Microsoft OAuth 2.0, real-time Chrome extension sync, and 2 production clients.
              </p>
            </div>
          </div>
        </motion.article>

        {/* Selected Systems */}
        <motion.article
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <p className="label">Key Systems</p>
          <div className="body space-y-6">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('project-detail', '/projects/layerzero')}
                className="link-ink font-normal text-[var(--ink)] font-serif text-[clamp(1.35rem,2vw,1.9rem)] cursor-pointer bg-transparent border-none p-0 inline"
              >
                Layerzero →
              </button>
              <p className="!mt-1">
                AI summarization engine routing between 4 models. SHA-256 Redis caching cut repeat latency from 9s to 150ms.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('project-detail', '/projects/purgeport')}
                className="link-ink font-normal text-[var(--ink)] font-serif text-[clamp(1.35rem,2vw,1.9rem)] cursor-pointer bg-transparent border-none p-0 inline"
              >
                purgeport →
              </button>
              <p className="!mt-1">
                Zero-runtime-dependency CLI published to npm{purgeportDownloads ? ` (${purgeportDownloads.toLocaleString()} live downloads)` : ''}. Inspects Internet sockets via terse lsof, resolves /proc/PID/exe, and dispatches graceful POSIX SIGTERM signals.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('project-detail', '/projects/jaas')}
                className="link-ink font-normal text-[var(--ink)] font-serif text-[clamp(1.35rem,2vw,1.9rem)] cursor-pointer bg-transparent border-none p-0 inline"
              >
                JaaS →
              </button>
              <p className="!mt-1">
                Groq GPT-OSS-120B repository evaluation and README buzzword audit engine with sub-2s inference and Bun runtime.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('project-detail', '/projects/calculator')}
                className="link-ink font-normal text-[var(--ink)] font-serif text-[clamp(1.35rem,2vw,1.9rem)] cursor-pointer bg-transparent border-none p-0 inline"
              >
                Calculator →
              </button>
              <p className="!mt-1">
                Full-stack calculator with custom Stripe payment gateway trigger when calculations equal 67.
              </p>
            </div>
          </div>
        </motion.article>

        {/* Awards */}
        <motion.article
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        >
          <p className="label">Honors</p>
          <div className="body space-y-4">
            <div>
              <p className="!mt-0">
                <strong className="text-[var(--ink)]">1st Place</strong> — ROTATECH 2K26 | Impact-A-Thon (Rotaract Club Lucknow SMS &amp; Rotary International, District 3120 · Oct 2026)
              </p>
              <p className="page-note !mt-1">
                Led team of five competing against 25+ teams from 5+ institutions. Recognized for technical execution and problem-solving.
              </p>
            </div>
            <div>
              <p className="!mt-0">
                <strong className="text-[var(--ink)]">1st Place</strong> — Ideas to Impact 2026 Innovation Hackathon (Led team of four, beating 50+ teams across 14+ institutions)
              </p>
            </div>
            <div>
              <p className="!mt-0">
                <strong className="text-[var(--ink)]">1st Place</strong> — CodeSprint DSA Coding Round (School of Management Sciences, Lucknow)
              </p>
            </div>
            <div>
              <p className="!mt-0">
                <strong className="text-[var(--ink)]">2nd Place (First Runner-Up)</strong> — Design Dynamics (Ingenuity 2k24, SMS Lucknow): UI/UX for hybrid education &amp; mental health.
              </p>
            </div>
          </div>
        </motion.article>
      </div>

      <div className="page-footer">
        <button
          type="button"
          onClick={() => onNavigate('projects', '/projects')}
          className="link-ink cursor-pointer bg-transparent border-none p-0"
        >
          <span className="arrow-l" aria-hidden="true">←</span> Projects
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact', '/contact')}
          className="link-ink cursor-pointer bg-transparent border-none p-0"
        >
          Contact <span className="arrow-r" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};

export default Resume;
