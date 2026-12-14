import React from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';
import { ReadStatement } from '../components/ReadStatement';
import { useNpmDownloads } from '../hooks/useNpmDownloads';

interface HomeProps {
  onNavigate: (id: string, path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const purgeportDownloads = useNpmDownloads('purgeport');

  const heroHeadline = "I build the backend,<br />the part of a product <em>nobody notices</em> until it’s missing.";

  return (
    <div className="wrap home-wrap">
      {/* Hero Section */}
      <div className="hero play">
        <div className="hero-headline">
          <SplitText
            tag="h1"
            text={heroHeadline}
            className="split"
            delay={120}
          />
        </div>

        <div className="hero-aside">
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          >
            <span className="who font-medium text-[var(--ink)]">Rishabh Sharma</span>, final-year
            B.Tech student in computer science (AI &amp; ML) at the School of Management
            Sciences, Lucknow. I work mostly with Node.js, JavaScript and databases.
          </motion.p>

          <motion.p
            className="now"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.65 }}
          >
            Currently building{' '}
            <button
              type="button"
              className="link-ink font-medium text-[var(--ink)] cursor-pointer bg-transparent border-none p-0 inline"
              onClick={() => onNavigate('projects', '/projects/purgeport')}
            >
              purgeport
            </button>
            , a command-line tool for developers{purgeportDownloads ? ` (${purgeportDownloads.toLocaleString()} downloads on npm)` : ''}.
          </motion.p>
        </div>
      </div>

      {/* Metrics Bar with slow, silky reveal */}
      <motion.div
        className="home-stats"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="home-stats-item">
          <div className="home-stat-label">Live CLI traction</div>
          <div className="home-stat-value">
            {purgeportDownloads ? purgeportDownloads.toLocaleString() : '487+'}
          </div>
          <div className="home-stat-note">npm downloads</div>
        </div>
        <div className="home-stats-item">
          <div className="home-stat-label">Cache-aside P99</div>
          <div className="home-stat-value">150ms</div>
          <div className="home-stat-note">down from 9s via Redis</div>
        </div>
        <div className="home-stats-item">
          <div className="home-stat-label">Competitions</div>
          <div className="home-stat-value">4 Podiums</div>
          <div className="home-stat-note">3x 1st Place · 1x 2nd Place</div>
        </div>
      </motion.div>

      {/* Philosophy / Reading Statement */}
      <div className="home-statement">
        <span className="home-statement-label page-label">Approach</span>
        <ReadStatement
          text="I care about the parts of a product that nobody sees: sign-in, caching, deployment. I built the whole backend for a B2B outreach platform, cut repeat requests in an AI summarizer from nine seconds to 150 milliseconds, and won 2 inter-college hackathons leading backend architecture."
          scrollContainerSelector=".page"
        />
      </div>

      <div className="home-footer">
        <button
          type="button"
          onClick={() => onNavigate('projects', '/projects')}
          className="link-ink cursor-pointer bg-transparent border-none p-0"
        >
          Projects <span className="arrow-r" aria-hidden="true">→</span>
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

export default Home;
