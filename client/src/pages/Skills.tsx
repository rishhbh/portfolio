import React from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';

interface SkillsProps {
  onNavigate: (id: string, path: string) => void;
}

interface SkillGroup {
  category: string;
  title: string;
  description: string;
  pills: string[];
  specs: string;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Runtimes & Systems',
    title: 'Node.js (18+) & Bun',
    description: 'Event-loop optimization, asynchronous I/O, native ES Modules, stream.pipeline, worker threads, and POSIX system call integration.',
    pills: ['Node.js 18+', 'Bun', 'TypeScript', 'Python 3.12', 'C++'],
    specs: 'Libuv thread pool • stream.pipeline • Worker threads • Native POSIX signals',
  },
  {
    category: 'APIs & Streaming',
    title: 'Express v5 & Real-Time Protocols',
    description: 'Strict schema boundary validation, RFC 7807 problem payloads, SSE token streaming, and authenticated real-time sockets.',
    pills: ['Express v5', 'REST Architecture', 'Zod', 'SSE (Server-Sent Events)', 'WebSockets'],
    specs: 'Server-Sent Events • Sliding-window rate limiting • Zod schema contracts • HttpOnly cookies',
  },
  {
    category: 'Storage & Caching',
    title: 'Distributed Redis & MongoDB',
    description: 'Sub-millisecond SHA-256 fingerprint caching, TTL policies, sliding-window rate limit counters, and 2dsphere geospatial room indexing.',
    pills: ['Upstash Redis', 'MongoDB Atlas', 'Mongoose', 'MySQL', 'Cloudflare R2'],
    specs: 'SHA-256 cache-first pipelines • 2dsphere indexing • MongoDB replica sets • R2 object storage',
  },
  {
    category: 'AI & Inference',
    title: 'Hybrid AI & Vector Retrieval',
    description: 'Routing between cloud LPUs and offline quantized models. High-dimensional vector embeddings, dual-path RAG, and strict JSON Schema outputs.',
    pills: ['Groq LPU (GPT-120B)', 'Gemini 3.5 Flash', 'Ollama (Gemma 4-bit)', 'Sarvam 30B', 'Qwen3 Vectors'],
    specs: 'Sub-2s Groq inference • Local 4-bit Ollama Gemma • Dual-path RAG • Multilingual Hinglish',
  },
  {
    category: 'DevOps & Tooling',
    title: 'Containerization & POSIX',
    description: 'Zero-runtime-dependency CLI publishing, Linux virtual filesystems (/proc), Docker Compose multi-container networks, and CI/CD automation.',
    pills: ['Linux / POSIX', 'Docker', 'Docker Compose', 'AWS EC2', 'GitHub Actions', 'npm Registry'],
    specs: 'lsof socket detection • POSIX SIGTERM • Multi-stage Docker builds • Automated CI/CD',
  },
];

export const Skills: React.FC<SkillsProps> = ({ onNavigate }) => {
  return (
    <div className="wrap">
      <header className="page-header">
        <div className="page-header-title">
          <SplitText tag="h1" text="Skills" className="page-title" delay={120} />
        </div>
        <div className="page-header-meta">
          <span className="page-label block tabular-nums">
            {String(SKILL_GROUPS.length).padStart(2, '0')} Domains
          </span>
          <span className="page-note block mt-1">
            Systems, APIs &amp; AI
          </span>
        </div>
      </header>

      {/* Technical Systems */}
      <div className="items items-anchored">
        {SKILL_GROUPS.map((item, idx) => (
          <motion.article
            key={idx}
            className="item"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.0,
              ease: [0.16, 1, 0.3, 1],
              delay: idx * 0.08,
            }}
          >
            <div className="meta">
              <span className="meta-index">{String(idx + 1).padStart(2, '0')}</span>
              <p>{item.category}</p>
              <p className="mt-1.5 page-note opacity-75">{item.specs}</p>
            </div>

            <div className="body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 page-note">
                {item.pills.map((pill, pIdx) => (
                  <React.Fragment key={pIdx}>
                    {pIdx > 0 && <span className="opacity-40 select-none">·</span>}
                    <span className="text-[var(--ink)]/80">{pill}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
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
          onClick={() => onNavigate('resume', '/resume')}
          className="link-ink cursor-pointer bg-transparent border-none p-0"
        >
          Resume <span className="arrow-r" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};

export default Skills;
