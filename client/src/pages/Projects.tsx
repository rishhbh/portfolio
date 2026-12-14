import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';
import { TerminalClip } from '../components/TerminalClip';
import { useNpmDownloads } from '../hooks/useNpmDownloads';
import { projects } from '../data/projects';

interface ProjectsProps {
  onNavigate: (id: string, path: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onNavigate }) => {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const purgeportDownloads = useNpmDownloads('purgeport');

  return (
    <div className="wrap">
      <header className="page-header">
        <div className="page-header-title">
          <SplitText tag="h1" text="Projects" className="page-title" delay={120} />
        </div>
        <div className="page-header-meta">
          <span className="page-label block tabular-nums">
            {String(projects.length).padStart(2, '0')} Selected Systems
          </span>
          <span className="page-note block mt-1">
            Architecture &amp; CLI tooling
          </span>
        </div>
      </header>

      <div className="items items-anchored">
        {projects.map((project, idx) => {
          const isPurgeport = project.slug === 'purgeport';
          const isHot = hoveredSlug === project.slug;

          const metaString = project.homeTags && project.homeTags.length > 0
            ? project.homeTags.join(', ')
            : project.techStack.slice(0, 5).join(', ');

          return (
            <motion.article
              key={project.slug}
              className={`item ${isPurgeport && isHot ? 'hot' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.05,
                ease: [0.16, 1, 0.3, 1],
                delay: idx * 0.1,
              }}
              onPointerEnter={() => setHoveredSlug(project.slug)}
              onPointerLeave={() => setHoveredSlug(null)}
              onFocus={() => setHoveredSlug(project.slug)}
              onBlur={() => setHoveredSlug(null)}
            >
              <div className="meta">
                <span className="meta-index">{String(idx + 1).padStart(2, '0')}</span>
                <p>{metaString}</p>
                {isPurgeport && purgeportDownloads ? (
                  <span className="block mt-1.5 page-note text-[var(--ink)] opacity-90">
                    {purgeportDownloads.toLocaleString()} live downloads
                  </span>
                ) : project.badgeText ? (
                  <span className="block mt-1.5 page-note opacity-75">
                    {project.category}
                  </span>
                ) : null}
              </div>

              <div className="body">
                <h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('project-detail', `/projects/${project.slug}`)}
                    className="link-ink text-left font-serif font-normal text-inherit leading-[inherit] tracking-[inherit] bg-transparent border-none p-0 cursor-pointer"
                  >
                    {project.name}
                  </button>
                </h3>

                <p>
                  {isPurgeport
                    ? `A command-line tool for developers, and my first. Published on npm with ${purgeportDownloads ? `${purgeportDownloads.toLocaleString()} downloads` : 'over 480 downloads'}.`
                    : project.tagline}
                </p>

                {/* For purgeport, display the interactive terminal typing clip */}
                {isPurgeport && (
                  <div className="mt-2">
                    <TerminalClip
                      isHot={isHot}
                      command="purgeport 3000"
                    />
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-6 page-label">
                  <button
                    type="button"
                    onClick={() => onNavigate('project-detail', `/projects/${project.slug}`)}
                    className="link-ink text-inherit bg-transparent border-none p-0 cursor-pointer"
                  >
                    Read more <span className="arrow-r" aria-hidden="true">→</span>
                  </button>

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
                      Live site <span className="arrow-ur" aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="page-footer">
        <button
          type="button"
          onClick={() => onNavigate('skills', '/skills')}
          className="link-ink cursor-pointer bg-transparent border-none p-0"
        >
          Skills <span className="arrow-r" aria-hidden="true">→</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('experience', '/experience')}
          className="link-ink cursor-pointer bg-transparent border-none p-0"
        >
          Experience <span className="arrow-r" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};

export default Projects;
