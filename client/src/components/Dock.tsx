import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NavItem {
  id: string;
  label: string;
  keyNumber: string;
  path: string;
}

interface DockProps {
  currentNav: string;
  onNavigate: (id: string, path: string) => void;
  items?: NavItem[];
  isTransitioning?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DEFAULT_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', keyNumber: '1', path: '/' },
  { id: 'projects', label: 'Projects', keyNumber: '2', path: '/projects' },
  { id: 'experience', label: 'Experience', keyNumber: '3', path: '/experience' },
  { id: 'skills', label: 'Skills', keyNumber: '4', path: '/skills' },
  { id: 'resume', label: 'Resume', keyNumber: '5', path: '/resume' },
  { id: 'contact', label: 'Contact', keyNumber: '6', path: '/contact' },
];

export const Dock: React.FC<DockProps> = ({
  currentNav,
  onNavigate,
  items = DEFAULT_ITEMS,
  isTransitioning = false,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerRef = useRef<'mouse' | 'touch' | 'pen'>('mouse');

  // Keyboard shortcut listeners (1-6, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setHoveredNav(null);
        triggerRef.current?.focus();
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.key.length !== 1) return;

      const target = e.target as HTMLElement | null;
      if (target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)) {
        return;
      }

      const match = items.find((item) => item.keyNumber === e.key);
      if (match) {
        e.preventDefault();
        onNavigate(match.id, match.path);
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items, onNavigate]);

  // Click outside to close
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (isOpen && dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setHoveredNav(null);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsOpen(true);
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setHoveredNav(null);
    }, 220);
  };

  const handleTriggerClick = (e: React.MouseEvent) => {
    if (lastPointerRef.current === 'mouse' && e.detail > 0) {
      setIsOpen(true);
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  const handleListPointerLeave = () => {
    setHoveredNav(null);
  };

  const activeLabel = items.find((item) => item.id === currentNav)?.label ?? 'See more';
  const markerTargetId = hoveredNav ?? currentNav;

  return (
    <div
      ref={dockRef}
      className={`dock ${isOpen ? 'open' : ''} ${isTransitioning ? 'is-transitioning' : ''}`.trim()}
      id="dock"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <button
        ref={triggerRef}
        className="dock-trigger"
        id="dock-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls="dock-panel"
        onPointerDown={(e) => {
          lastPointerRef.current = e.pointerType as 'mouse' | 'touch' | 'pen';
        }}
        onClick={handleTriggerClick}
      >
        <span className="overflow-hidden relative inline-flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeLabel}
              initial={{ y: 10, opacity: 0, filter: 'blur(3px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -10, opacity: 0, filter: 'blur(3px)' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeLabel}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="plus" aria-hidden="true">+</span>
      </button>

      <nav className="dock-panel" id="dock-panel" aria-label="Pages">
        <div>
          <ul
            className="dock-list"
            onPointerLeave={handleListPointerLeave}
          >
            {items.map((item, idx) => {
              const isCurrent = currentNav === item.id;
              const isMarkerHere = markerTargetId === item.id;
              const reverseIdx = items.length - 1 - idx;
              return (
                <motion.li
                  key={item.id}
                  initial={false}
                  animate={
                    isOpen
                      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                      : { opacity: 0, y: 12, filter: 'blur(3px)' }
                  }
                  transition={
                    isOpen
                      ? {
                          type: 'spring',
                          stiffness: 360,
                          damping: 28,
                          mass: 0.75,
                          delay: 0.08 + reverseIdx * 0.035,
                        }
                      : { duration: 0.16, ease: 'easeOut' }
                  }
                >
                  <button
                    type="button"
                    data-nav={item.id}
                    aria-current={isCurrent ? 'page' : undefined}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setHoveredNav(item.id);
                    }}
                    onFocus={() => setHoveredNav(item.id)}
                    onBlur={() => setHoveredNav(null)}
                    onClick={() => {
                      onNavigate(item.id, item.path);
                      setHoveredNav(null);
                      setIsOpen(false);
                    }}
                  >
                    {isMarkerHere && (
                      <motion.span
                        layoutId={isOpen ? 'dock-marker' : undefined}
                        className="dock-marker"
                        aria-hidden="true"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                          mass: 0.8,
                        }}
                      />
                    )}
                    <span className="label-text">{item.label}</span>
                    <kbd>{item.keyNumber}</kbd>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </nav>
    </div>
  );
};
