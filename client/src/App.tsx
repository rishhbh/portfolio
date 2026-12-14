import { useState, useEffect, useRef, useCallback } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Dock } from './components/Dock';
import { BottomBlur } from './components/BottomBlur';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import { projects } from './data/projects';
import { useLenisScroll } from './hooks/useLenisScroll';

interface RouteTarget {
  id: string; // 'home' | 'projects' | 'experience' | 'skills' | 'resume' | 'contact' | 'project-detail'
  path: string;
  slug?: string;
  tone: 'light' | 'dark';
}

const TONES: Record<string, 'light' | 'dark'> = {
  home: 'light',
  projects: 'dark',
  'project-detail': 'dark',
  experience: 'light',
  skills: 'dark',
  resume: 'light',
  contact: 'dark',
};

const TITLES: Record<string, string> = {
  home: 'Rishabh Sharma, backend engineer',
  projects: 'Projects, Rishabh Sharma',
  'project-detail': 'Project Details, Rishabh Sharma',
  experience: 'Experience, Rishabh Sharma',
  skills: 'Skills & Architecture, Rishabh Sharma',
  resume: 'Resume, Rishabh Sharma',
  contact: 'Contact, Rishabh Sharma',
};

function parseCurrentRoute(): RouteTarget {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const path = window.location.pathname.replace(/^\//, '');
  const effective = hash || path;

  if (effective.startsWith('projects/') || effective.startsWith('work/')) {
    const slug = effective.split('/')[1];
    return {
      id: 'project-detail',
      path: `/projects/${slug}`,
      slug,
      tone: 'dark',
    };
  }

  if (effective === 'projects' || effective === 'work') {
    return { id: 'projects', path: '/projects', tone: 'dark' };
  }

  if (effective === 'experience' || effective === 'history') {
    return { id: 'experience', path: '/experience', tone: 'light' };
  }

  if (effective === 'skills') {
    return { id: 'skills', path: '/skills', tone: 'dark' };
  }

  if (effective === 'resume') {
    return { id: 'resume', path: '/resume', tone: 'light' };
  }

  if (effective === 'contact' || effective === 'dispatch') {
    return { id: 'contact', path: '/contact', tone: 'dark' };
  }

  return { id: 'home', path: '/', tone: 'light' };
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteTarget>(parseCurrentRoute);

  // Active page slot in DOM: 'home', 'projects', etc., or 'project-detail-a' / 'project-detail-b'
  const [activeSlot, setActiveSlot] = useState<string>(() => {
    const initial = parseCurrentRoute();
    return initial.id === 'project-detail' ? 'project-detail-a' : initial.id;
  });

  // Track slugs for detail slots A and B
  const [detailSlugA, setDetailSlugA] = useState<string>(() => {
    const initial = parseCurrentRoute();
    return initial.id === 'project-detail' && initial.slug ? initial.slug : (projects[0]?.slug || 'layerzero');
  });
  const [detailSlugB, setDetailSlugB] = useState<string>('purgeport');

  const [transitioning, setTransitioning] = useState<{
    fromSlot: string;
    toSlot: string;
    fromTone: 'light' | 'dark';
    dimFrom: string;
  } | null>(null);
  const [slotVisits, setSlotVisits] = useState<Record<string, number>>({});
  const [isDockOpen, setIsDockOpen] = useState(false);
  const [dockBackdropReady, setDockBackdropReady] = useState(true);

  const pageDomRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const dockDimRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const queuedRouteRef = useRef<RouteTarget | null>(null);
  const busyRef = useRef(false);

  // Smooth inertial momentum scrolling powered by Lenis
  useLenisScroll({
    activeSlot,
    pageDomRefs,
    isTransitioning: !!transitioning,
  });

  // Sync document tone and theme-color meta
  const applyTone = useCallback((tone: 'light' | 'dark') => {
    document.documentElement.dataset.tone = tone;
    const themeMeta = document.getElementById('theme-color');
    if (themeMeta) {
      themeMeta.setAttribute('content', tone === 'dark' ? '#141414' : '#f5f5f4');
    }
  }, []);

  // Update page title
  const applyTitle = useCallback((target: RouteTarget) => {
    if (target.id === 'project-detail' && target.slug) {
      const found = projects.find((p) => p.slug === target.slug);
      document.title = found
        ? `${found.name}, Rishabh Sharma`
        : 'Project Details, Rishabh Sharma';
    } else {
      document.title = TITLES[target.id] || 'Rishabh Sharma, backend engineer';
    }
  }, []);

  const executeTransition = useCallback(
    (to: RouteTarget) => {
      const reduce =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const fromRoute = currentRoute;
      if (fromRoute.id === to.id && fromRoute.slug === to.slug) return;

      if (busyRef.current) {
        queuedRouteRef.current = to;
        return;
      }

      // Determine the target slot
      let toSlot = to.id;
      if (to.id === 'project-detail') {
        // Toggle between slot A and slot B to allow cross-project transition
        if (activeSlot === 'project-detail-a') {
          toSlot = 'project-detail-b';
          setDetailSlugB(to.slug || 'layerzero');
        } else {
          toSlot = 'project-detail-a';
          setDetailSlugA(to.slug || 'layerzero');
        }
      }

      const fromSlot = activeSlot;

      applyTone(to.tone);
      applyTitle(to);

      if (reduce) {
        setSlotVisits((prev) => ({ ...prev, [toSlot]: (prev[toSlot] || 0) + 1 }));
        setCurrentRoute(to);
        setActiveSlot(toSlot);
        const toEl = pageDomRefs.current[toSlot];
        if (toEl) toEl.scrollTop = 0;
        return;
      }

      busyRef.current = true;

      // Prepare target element: ensure incoming page starts cleanly at top
      const toEl = pageDomRefs.current[toSlot];
      if (toEl) {
        toEl.scrollTop = 0;
      }

      // Capture exact live scale & dim opacity so leaving flows continuously from dock hover
      const fromEl = pageDomRefs.current[fromSlot];
      if (fromEl) {
        const computedTransform = window.getComputedStyle(fromEl).transform;
        let startScale = '1';
        if (computedTransform && computedTransform !== 'none') {
          const match = computedTransform.match(/^matrix\(([^,]+),/);
          if (match) startScale = match[1].trim() || '1';
        }
        fromEl.style.setProperty('--leave-start-scale', startScale);
      }

      const dimFrom = dockDimRef.current
        ? window.getComputedStyle(dockDimRef.current).opacity || '0'
        : '0';

      // Remount only the incoming slot so its Framer Motion reveals replay with the slide-up,
      // while leaving fromSlot mounted to preserve its scroll position during the leaving transition.
      setSlotVisits((prev) => ({ ...prev, [toSlot]: (prev[toSlot] || 0) + 1 }));
      setDockBackdropReady(false);
      setTransitioning({
        fromSlot,
        toSlot,
        fromTone: fromRoute.tone,
        dimFrom,
      });

      const timer = setTimeout(() => {
        // Now that fromSlot is completely hidden, reset its scroll position and handoff style
        const leavingEl = pageDomRefs.current[fromSlot];
        if (leavingEl) {
          leavingEl.scrollTop = 0;
          leavingEl.style.removeProperty('--leave-start-scale');
        }

        setCurrentRoute(to);
        setActiveSlot(toSlot);
        setTransitioning(null);
        busyRef.current = false;
      }, 1350);

      return () => clearTimeout(timer);
    },
    [currentRoute, activeSlot, applyTone, applyTitle]
  );

  // Delay dock backdrop activation until after the newly landed .page.is-current paints at scale(1)
  useEffect(() => {
    if (transitioning) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setDockBackdropReady(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [transitioning]);

  // Flush any queued fast navigation only after React commits the newly active route/slot
  useEffect(() => {
    if (transitioning || busyRef.current) return;
    const next = queuedRouteRef.current;
    if (!next) return;
    queuedRouteRef.current = null;
    if (next.id !== currentRoute.id || next.slug !== currentRoute.slug) {
      executeTransition(next);
    }
  }, [transitioning, currentRoute, executeTransition]);

  const navigateTo = useCallback(
    (id: string, path: string) => {
      let slug: string | undefined;
      let effectiveId = id;

      if (path.startsWith('/projects/') && path !== '/projects') {
        effectiveId = 'project-detail';
        slug = path.split('/')[2];
      }

      const tone = TONES[effectiveId] || 'light';
      const target: RouteTarget = { id: effectiveId, path, slug, tone };

      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }

      executeTransition(target);
    },
    [executeTransition]
  );

  // Popstate / back-forward browser navigation
  useEffect(() => {
    const handlePopState = () => {
      const target = parseCurrentRoute();
      executeTransition(target);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, [executeTransition]);

  // Sync top-edge 1px scroll hairline to active page container
  useEffect(() => {
    const activeEl = pageDomRefs.current[activeSlot];
    const bar = progressRef.current;
    if (!activeEl || !bar) return;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const maxScroll = activeEl.scrollHeight - activeEl.clientHeight;
      const ratio = maxScroll > 4 ? Math.min(1, Math.max(0, activeEl.scrollTop / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      bar.style.opacity = ratio > 0.005 ? '0.45' : '0';
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    activeEl.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      activeEl.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeSlot, transitioning]);

  // Initial mount tone and title setup
  useEffect(() => {
    applyTone(currentRoute.tone);
    applyTitle(currentRoute);
  }, [applyTone, applyTitle, currentRoute]);

  // Helper to determine CSS classes for each persistent page container
  const getPageClass = (slot: string) => {
    if (transitioning) {
      if (slot === transitioning.fromSlot) return 'page leaving';
      if (slot === transitioning.toSlot) return 'page entering';
      return 'page';
    }
    if (slot === activeSlot) {
      return 'page is-current';
    }
    return 'page';
  };

  // Active dock nav identifier (updates immediately on transition start so Dock stays in sync)
  const activeNavSlot = transitioning ? transitioning.toSlot : activeSlot;
  const dockNavId = activeNavSlot.startsWith('project-detail') ? 'projects' : activeNavSlot;

  const showDockBackdrop = isDockOpen && !transitioning && dockBackdropReady;

  return (
    <MotionConfig reducedMotion="user">
    <HelmetProvider>
      <Helmet>
        <title>{TITLES[currentRoute.id] || 'Rishabh Sharma, backend engineer'}</title>
        <meta name="theme-color" content={currentRoute.tone === 'dark' ? '#141414' : '#f5f5f4'} />
      </Helmet>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-px z-50 pointer-events-none origin-left bg-[var(--ink)] transition-opacity duration-300"
        style={{ transform: 'scaleX(0)', opacity: 0 }}
      />

      <main
        className={`app-main ${transitioning ? 'is-transitioning' : ''} ${showDockBackdrop ? 'dock-open' : ''}`.trim()}
        data-stage-tone={transitioning ? transitioning.fromTone : currentRoute.tone}
      >
        {/* HOME PAGE */}
        <div
          ref={(el) => { pageDomRefs.current['home'] = el; }}
          id="page-home"
          className={getPageClass('home')}
          data-tone="light"
        >
          <Home key={slotVisits['home'] || 0} onNavigate={navigateTo} />
        </div>

        {/* PROJECTS PAGE */}
        <div
          ref={(el) => { pageDomRefs.current['projects'] = el; }}
          id="page-projects"
          className={getPageClass('projects')}
          data-tone="dark"
        >
          <Projects key={slotVisits['projects'] || 0} onNavigate={navigateTo} />
        </div>

        {/* PROJECT DETAIL SLOT A */}
        <div
          ref={(el) => { pageDomRefs.current['project-detail-a'] = el; }}
          id="page-project-detail-a"
          className={getPageClass('project-detail-a')}
          data-tone="dark"
        >
          <ProjectDetail key={slotVisits['project-detail-a'] || 0} slug={detailSlugA} onNavigate={navigateTo} />
        </div>

        {/* PROJECT DETAIL SLOT B */}
        <div
          ref={(el) => { pageDomRefs.current['project-detail-b'] = el; }}
          id="page-project-detail-b"
          className={getPageClass('project-detail-b')}
          data-tone="dark"
        >
          <ProjectDetail key={slotVisits['project-detail-b'] || 0} slug={detailSlugB} onNavigate={navigateTo} />
        </div>

        {/* EXPERIENCE PAGE */}
        <div
          ref={(el) => { pageDomRefs.current['experience'] = el; }}
          id="page-experience"
          className={getPageClass('experience')}
          data-tone="light"
        >
          <Experience key={slotVisits['experience'] || 0} onNavigate={navigateTo} />
        </div>

        {/* SKILLS PAGE */}
        <div
          ref={(el) => { pageDomRefs.current['skills'] = el; }}
          id="page-skills"
          className={getPageClass('skills')}
          data-tone="dark"
        >
          <Skills key={slotVisits['skills'] || 0} onNavigate={navigateTo} />
        </div>

        {/* RESUME PAGE */}
        <div
          ref={(el) => { pageDomRefs.current['resume'] = el; }}
          id="page-resume"
          className={getPageClass('resume')}
          data-tone="light"
        >
          <Resume key={slotVisits['resume'] || 0} onNavigate={navigateTo} />
        </div>

        {/* CONTACT PAGE */}
        <div
          ref={(el) => { pageDomRefs.current['contact'] = el; }}
          id="page-contact"
          className={getPageClass('contact')}
          data-tone="dark"
        >
          <Contact key={slotVisits['contact'] || 0} onNavigate={navigateTo} />
        </div>

        <div ref={dockDimRef} className="dock-dim" aria-hidden="true" />

        {transitioning && (
          <div
            key={`${transitioning.fromSlot}-${transitioning.toSlot}-${slotVisits[transitioning.toSlot] || 0}`}
            className="page-dim"
            style={{ '--dim-from': transitioning.dimFrom } as React.CSSProperties}
            aria-hidden="true"
          />
        )}
      </main>

      <div className={`dock-guides ${showDockBackdrop ? 'is-open' : ''}`.trim()} aria-hidden="true" />

      <BottomBlur />

      {/* Floating Bottom Dock */}
      <Dock
        currentNav={dockNavId}
        onNavigate={navigateTo}
        isTransitioning={!!transitioning}
        onOpenChange={setIsDockOpen}
      />
    </HelmetProvider>
    </MotionConfig>
  );
}

export default App;
