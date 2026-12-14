import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';

interface ContactProps {
  onNavigate: (id: string, path: string) => void;
}

function formatIstTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export const Contact: React.FC<ContactProps> = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState(formatIstTime);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setIstTime(formatIstTime()), 30000);
    return () => {
      clearInterval(interval);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rishabh223300@gmail.com');
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setStatusMessage('Please enter your email and message.');
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    const contactApiEndpoint = import.meta.env.VITE_API_URL
      ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api/contact`
      : '/api/contact';

    try {
      const res = await fetch(contactApiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setStatusMessage('Note sent. I’ll reply shortly.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setStatusMessage('Couldn’t send automatically — please email rishabh223300@gmail.com directly.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error — please email rishabh223300@gmail.com directly.');
    }
  };

  return (
    <div className="wrap">
      <header className="page-header">
        <div className="page-header-title">
          <SplitText tag="h1" text="Contact" className="page-title" delay={150} />
        </div>
        <div className="page-header-meta">
          <span className="page-label block">Direct &amp; Dispatch</span>
          <span className="page-note block mt-1 tabular-nums">
            {istTime} IST · Lucknow
          </span>
        </div>
      </header>

      {/* Direct Contact Channels */}
      <div className="items contact">
        <motion.div
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        >
          <p className="label">Email</p>
          <div className="body flex flex-wrap items-baseline gap-4">
            <a className="mono link-ink" href="mailto:rishabh223300@gmail.com">
              rishabh223300@gmail.com
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="page-label hover:!text-[var(--ink)] bg-transparent border-none p-0 cursor-pointer transition-colors"
            >
              {copied ? 'copied' : 'copy'}
            </button>
          </div>
        </motion.div>

        <motion.div
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        >
          <p className="label">GitHub</p>
          <div className="body">
            <a
              className="mono link-ink"
              href="https://github.com/rishhbh"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/rishhbh
            </a>
          </div>
        </motion.div>

        <motion.div
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.19 }}
        >
          <p className="label">LinkedIn</p>
          <div className="body">
            <a
              className="mono link-ink"
              href="https://linkedin.com/in/rishabhh-sharma"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/rishabhh-sharma
            </a>
          </div>
        </motion.div>

        <motion.div
          className="item"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.26 }}
        >
          <p className="label">Location</p>
          <div className="body">
            <span className="mono text-[var(--muted)] tabular-nums">
              Lucknow, India · {istTime} IST
            </span>
          </div>
        </motion.div>
      </div>

      {/* Direct Dispatch Message Form */}
      <motion.div
        className="item border-t border-[var(--rule)] !border-b-0"
        style={{ marginTop: 'var(--section-gap)' }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <div className="label">
          <h2 className="font-serif text-[length:var(--text-stat)] leading-[1.08] text-[var(--ink)] normal-case tracking-[-0.015em]">
            Send a note
          </h2>
          <p className="page-note mt-2">
            Open to backend engineering roles and systems work.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="body space-y-5 max-w-[58ch]">
          <div>
            <label
              htmlFor="contact-name"
              className="block page-label mb-1.5"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="editorial-input"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block page-label mb-1.5"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@domain.com"
              required
              className="editorial-input"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block page-label mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="What are you working on?"
              required
              className="editorial-textarea"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="editorial-btn"
          >
            {status === 'loading' ? 'Sending...' : 'Send message →'}
          </button>

          {statusMessage && (
            <p
              className={`mt-3 page-note border-l-2 pl-3 ${
                status === 'success'
                  ? 'border-[var(--ink)] text-[var(--ink)]'
                  : 'border-[var(--rule)] text-[var(--muted)]'
              }`}
            >
              {statusMessage}
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;
