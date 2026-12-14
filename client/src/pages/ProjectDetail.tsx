import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';
import { TerminalClip } from '../components/TerminalClip';
import { useNpmDownloads } from '../hooks/useNpmDownloads';
import { projects, type Project } from '../data/projects';

interface ProjectDetailProps {
  slug: string;
  onNavigate: (id: string, path: string) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ slug, onNavigate }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const purgeportDownloads = useNpmDownloads('purgeport');

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project: Project | undefined = projects[currentIndex];

  const galleryItems = useMemo(() => {
    if (!project?.images) return [];
    return project.images.map((imgName) => {
      const isExternal = imgName.startsWith('http://') || imgName.startsWith('https://');
      const isPurgeportPng = imgName === 'purgeport.png';
      return {
        src: isExternal
          ? imgName
          : isPurgeportPng
          ? '/purgeport.png'
          : `/${imgName.replace(/\.png$/, '.webp')}`,
        fallback: isExternal
          ? imgName
          : isPurgeportPng
          ? 'https://raw.githubusercontent.com/rishhbh/purgeport/main/assets/purgeport.png'
          : `/${imgName}`,
      };
    });
  }, [project]);

  useEffect(() => {
    if (lightboxIndex === null || galleryItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length));
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryItems.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, galleryItems.length]);

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  if (!project) {
    return (
      <div className="wrap pt-20">
        <h1 className="font-serif text-3xl">Project Not Found</h1>
        <p className="mt-4 text-[var(--muted)]">The requested architecture specification does not exist.</p>
        <button
          type="button"
          onClick={() => onNavigate('projects', '/projects')}
          className="link-ink mt-6 inline-block font-mono text-sm"
        >
          ← Return to Projects
        </button>
      </div>
    );
  }

  // Parse "How It Works" phases
  const renderPhases = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return null;

      const numMatch = trimmed.match(/^(\d+)\.\s+(.*?)(:\s+.*)?$/);
      if (numMatch) {
        const num = numMatch[1];
        const title = numMatch[2];
        const rest = numMatch[3] ? numMatch[3].slice(2) : '';
        return (
          <div key={idx} className="phase-card">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--muted)] border border-[var(--rule)] px-2 py-0.5">
                Phase {num.padStart(2, '0')}
              </span>
              <span className="font-medium text-base text-[var(--ink)]">{title}</span>
            </div>
            {rest && (
              <p className="mt-2 text-[0.9375rem] text-[var(--muted)] leading-[1.7]">
                {rest}
              </p>
            )}
          </div>
        );
      }

      return (
        <p key={idx} className="text-[0.9375rem] text-[var(--muted)] leading-[1.7] mb-5">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="wrap">
      {/* Top Back Navigation */}
      <div className="pt-8 sm:pt-12 pb-3 flex items-center justify-between border-b border-[var(--rule)]">
        <button
          type="button"
          onClick={() => onNavigate('projects', '/projects')}
          className="link-ink inline-flex items-center gap-2 page-label hover:!text-[var(--ink)] cursor-pointer bg-transparent border-none p-0"
        >
          <span className="arrow-l" aria-hidden="true">←</span> Projects
        </button>
        <span className="page-label tabular-nums">
          {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Project Title with SplitText */}
      <header className="pt-4 pb-8">
        <SplitText
          tag="h1"
          text={project.name}
          className="page-title !pt-6 !pb-3"
          delay={120}
          trigger={project.slug}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-6">
          <div className="flex flex-wrap items-center gap-3 page-label">
            <span className="border border-[var(--rule)] px-2.5 py-1">
              {project.category}
            </span>
            {project.badgeText && (
              <span className="text-[var(--ink)] font-medium normal-case tracking-[0.04em]">
                {project.slug === 'purgeport' && purgeportDownloads
                  ? `Zero-dependency npm CLI · ${purgeportDownloads.toLocaleString()} live downloads`
                  : project.badgeText}
              </span>
            )}
          </div>

          <div className="flex items-center gap-6 page-label">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-ink text-inherit"
              >
                GitHub <span className="arrow-ur" aria-hidden="true">↗</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-ink text-inherit"
              >
                {project.slug === 'purgeport' ? (
                  <>
                    npm <span className="arrow-ur" aria-hidden="true">↗</span>
                  </>
                ) : (
                  <>
                    Live site <span className="arrow-ur" aria-hidden="true">↗</span>
                  </>
                )}
              </a>
            )}
          </div>
        </div>

        <p className="mt-6 font-serif text-[clamp(1.4rem,2.4vw,2.5rem)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] max-w-[52ch]">
          {project.tagline}
        </p>
      </header>

      {/* Screenshots Gallery */}
      {galleryItems.length > 0 && (
        <section className="mb-14">
          <div className="flex items-baseline justify-between mb-5 border-b border-[var(--rule)] pb-3">
            <h2 className="font-serif text-[length:var(--text-stat)] leading-[1.08]">Screens</h2>
            <span className="page-label tabular-nums">
              {galleryItems.length} {galleryItems.length === 1 ? 'frame' : 'frames'}
            </span>
          </div>

          <div className={galleryItems.length === 1 ? 'max-w-3xl' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
            {galleryItems.map((item, imgIdx) => (
              <motion.figure
                key={imgIdx}
                className="m-0"
                initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                  delay: imgIdx * 0.08,
                }}
              >
                <div
                  onClick={() => setLightboxIndex(imgIdx)}
                  className="group relative border border-[var(--rule)] bg-[var(--panel)] overflow-hidden cursor-pointer aspect-video transition-colors hover:border-[var(--ink)]"
                >
                  <img
                    src={item.src}
                    alt={`${project.name} screen ${imgIdx + 1}`}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src !== item.fallback) {
                        target.src = item.fallback;
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="font-mono text-xs text-white bg-black/75 px-3 py-1 border border-white/20">
                      Expand ↗
                    </span>
                  </div>
                </div>
                <figcaption className="font-mono text-[11px] text-[var(--muted)] mt-2 tabular-nums">
                  {String(imgIdx + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      )}

      <div className="items mt-4">
        {/* Interactive Project-Specific Demonstration */}
        {project.slug === 'purgeport' && (
          <article className="item">
            <p className="label">Terminal</p>
            <div className="body">
              <div className="border border-[var(--rule)] p-6 bg-[var(--panel)] max-w-[58ch]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-[var(--rule)] pb-3">
                  <span className="page-label">Interactive POSIX terminal</span>
                  <span className="page-note">Pure ESM · Zero Dependencies</span>
                </div>
                <p className="page-note !mt-0 mb-4">
                  Type any command below (e.g. <code className="font-mono text-[var(--ink)]">purgeport 3000</code> or <code className="font-mono text-[var(--ink)]">purgeport --help</code>) to simulate kernel socket inspection:
                </p>
                <TerminalClip
                  isHot={true}
                  interactive={true}
                  command="purgeport 3000"
                />
              </div>
            </div>
          </article>
        )}

        {project.slug === 'layerzero' && (
          <article className="item">
            <p className="label">Benchmark</p>
            <div className="body">
              <div className="border border-[var(--rule)] p-6 bg-[var(--panel)] max-w-[58ch] space-y-5">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between page-note">
                    <span>Cold miss (direct LLM)</span>
                    <span className="text-[var(--ink)] tabular-nums">9s</span>
                  </div>
                  <div className="h-1 w-full bg-[var(--rule)]/40 overflow-hidden">
                    <motion.div
                      className="h-full bg-[var(--muted)] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between page-note">
                    <span>Hot hit (SHA-256 Redis)</span>
                    <span className="text-[var(--ink)] tabular-nums">150ms</span>
                  </div>
                  <div className="h-1 w-full bg-[var(--rule)]/40 overflow-hidden">
                    <motion.div
                      className="h-full bg-[var(--ink)] origin-left"
                      style={{ width: '1.67%', minWidth: '3px' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Problem */}
        <article className="item">
          <p className="label">Problem</p>
          <div className="body">
            <p className="!mt-0">
              {project.problem}
            </p>
          </div>
        </article>

        {/* How it works */}
        <article className="item">
          <p className="label">How it works</p>
          <div className="body max-w-[58ch]">
            {renderPhases(project.howItWorks)}
          </div>
        </article>

        {/* Highlights */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <article className="item">
            <p className="label">Highlights</p>
            <div className="body">
              <ul className="space-y-3 list-none p-0 page-body">
                {project.keyFeatures.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[var(--ink)] mt-1 select-none">—</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {/* Stack */}
        <article className="item">
          <p className="label">Stack</p>
          <div className="body">
            {project.categorizedTags && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-5">
                {project.categorizedTags.ai && project.categorizedTags.ai.length > 0 && (
                  <div>
                    <span className="page-label block mb-2">
                      AI &amp; inference
                    </span>
                    <div className="page-note text-[var(--ink)]/85 leading-relaxed">
                      {project.categorizedTags.ai.join(' · ')}
                    </div>
                  </div>
                )}

                {project.categorizedTags.backend && project.categorizedTags.backend.length > 0 && (
                  <div>
                    <span className="page-label block mb-2">
                      Backend &amp; storage
                    </span>
                    <div className="page-note text-[var(--ink)]/85 leading-relaxed">
                      {project.categorizedTags.backend.join(' · ')}
                    </div>
                  </div>
                )}

                {project.categorizedTags.devops && project.categorizedTags.devops.length > 0 && (
                  <div>
                    <span className="page-label block mb-2">
                      Infrastructure &amp; DevOps
                    </span>
                    <div className="page-note text-[var(--ink)]/85 leading-relaxed">
                      {project.categorizedTags.devops.join(' · ')}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 border-t border-[var(--rule)] page-note">
              {project.techStack.map((tech, tIdx) => (
                <React.Fragment key={tIdx}>
                  {tIdx > 0 && <span className="opacity-40 select-none">·</span>}
                  <span>{tech}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </article>

        {/* Outcome */}
        {project.result && (
          <article className="item">
            <p className="label">Outcome</p>
            <div className="body">
              <p className="font-serif !text-[clamp(1.35rem,2.2vw,2.1rem)] !leading-[1.3] !text-[var(--ink)] !mt-0">
                {project.slug === 'purgeport' && purgeportDownloads
                  ? `Published to npm with zero runtime dependencies (v1.3.0) · ${purgeportDownloads.toLocaleString()} downloads · npx purgeport`
                  : project.result}
              </p>
            </div>
          </article>
        )}
      </div>

      {/* Bottom Navigation between Projects */}
      <footer className="page-footer">
        <button
          type="button"
          onClick={() => onNavigate('project-detail', `/projects/${prevProject.slug}`)}
          className="link-ink text-left !font-serif !text-[clamp(1.25rem,2vw,2rem)] !normal-case !tracking-[-0.015em] cursor-pointer bg-transparent border-none p-0"
        >
          <span className="page-label block mb-1">
            <span className="arrow-l" aria-hidden="true">←</span> Previous
          </span>
          {prevProject.name}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('project-detail', `/projects/${nextProject.slug}`)}
          className="link-ink text-right !font-serif !text-[clamp(1.25rem,2vw,2rem)] !normal-case !tracking-[-0.015em] cursor-pointer bg-transparent border-none p-0 ml-auto"
        >
          <span className="page-label block mb-1">
            Next <span className="arrow-r" aria-hidden="true">→</span>
          </span>
          {nextProject.name}
        </button>
      </footer>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && galleryItems[lightboxIndex] && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxIndex(null)}
        >
          <div className="relative max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryItems[lightboxIndex].src}
              alt={`${project.name} screen ${lightboxIndex + 1}`}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const fallback = galleryItems[lightboxIndex].fallback;
                if (target.src !== fallback) {
                  target.src = fallback;
                }
              }}
              className="lightbox-content"
            />
            <div className="mt-3 flex items-center justify-between font-mono text-xs text-white/80">
              <span className="tabular-nums">
                {lightboxIndex + 1} / {galleryItems.length}
              </span>
              <div className="flex items-center gap-3">
                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length)
                      }
                      className="bg-black/70 text-white px-2.5 py-1 border border-white/20 cursor-pointer hover:border-white/50"
                      aria-label="Previous screenshot"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryItems.length)}
                      className="bg-black/70 text-white px-2.5 py-1 border border-white/20 cursor-pointer hover:border-white/50"
                      aria-label="Next screenshot"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="bg-black/70 text-white px-3 py-1 border border-white/20 cursor-pointer hover:border-white/50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
