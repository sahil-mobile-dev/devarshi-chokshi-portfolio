import { useState, type FormEvent } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  HeartHandshake,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Sparkles
} from 'lucide-react';
import { CASE_STUDIES, PROFILE, SERVICES, STACK_GROUPS, type CaseStudy } from './data/portfolioData';
import { InteractivePhoneCard } from './components/InteractivePhoneCard';
import { CaseStudyModal } from './components/CaseStudyModal';

const MARQUEE_ITEMS = [
  'ANGULAR',
  'REACT.JS',
  'REACT NATIVE',
  'TYPESCRIPT',
  'JAVA MICROSERVICES',
  'REST API INTEGRATION',
  'JEST & RTL',
  'DATADOG',
  'CLAUDE CODE',
  'GITLAB CI'
];

const PROJECT_TYPES = [
  'Web App (React / Angular)',
  'Mobile App (React Native)',
  'API & Microservice Integration',
  'QA, Maintenance & Consultation'
];

const SHOW_ENQUIRY_FORM = false;

export function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  // Enquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [timeline, setTimeline] = useState('2–4 weeks');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ ok: boolean; text: string; staticFallback?: boolean } | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const activeService = SERVICES[activeServiceIdx];

  function formatBriefText() {
    return `Hi Devarshi,\n\nI'd love to discuss a project:\n• Name: ${name}\n• Email: ${email}\n• Scope: ${projectType}\n• Timeline: ${timeline}\n• Brief: ${message}`;
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(formatBriefText());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  }

  async function handleEnquire(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, projectType, timeline, message })
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setSubmitResult({
          ok: true,
          staticFallback: true,
          text: 'Brief prepared! Copy it below or message Devarshi directly on LinkedIn.'
        });
        return;
      }

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitResult({ ok: false, text: data.error || 'Please check your details and try again.' });
      } else {
        setSubmitResult({ ok: true, text: data.message });
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setSubmitResult({
        ok: true,
        staticFallback: true,
        text: 'Brief prepared! Copy it below or message Devarshi directly on LinkedIn.'
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', paddingBottom: '96px' }}>
      {/* Soft Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #C26A5A, #5C7563)',
          zIndex: 70
        }}
      />

      {/* Minimal Floating Header */}
      <header style={{ position: 'sticky', top: '18px', zIndex: 60, padding: '0 20px' }}>
        <nav
          className="glass-nav container"
          style={{
            maxWidth: '940px',
            padding: '10px 18px',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <a
            href="#top"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
              color: '#261f1d'
            }}
          >
            <span
              className="font-serif-display"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '999px',
                background: '#F6E5E1',
                color: '#C26A5A',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '15px'
              }}
            >
              {PROFILE.monogram}
            </span>
            <span style={{ fontWeight: 600, fontSize: '15px', letterSpacing: '-0.01em' }}>Devarshi Chokshi</span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '13.5px', color: '#6e625d', fontWeight: 500 }}>
            <a href="#work" style={{ color: 'inherit', textDecoration: 'none' }}>
              Work
            </a>
            <a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>
              Services
            </a>
            <a href="#enquire" style={{ color: 'inherit', textDecoration: 'none' }}>
              Enquire
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: '1px solid rgba(38, 31, 29, 0.12)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#261f1d',
                textDecoration: 'none',
                background: '#ffffff'
              }}
            >
              <Linkedin size={15} />
            </a>
            <a href="#enquire" className="pill-btn pill-primary" style={{ padding: '9px 16px', fontSize: '13px' }}>
              Let’s Talk <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="container" style={{ marginTop: '64px' }}>
        {/* OPEN, BREATHABLE HERO */}
        <section className="bento-grid" style={{ alignItems: 'center', gap: '40px' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="col-7"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '26px'
            }}
          >
            <div>
              <div
                className="font-mono-tech"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '11px',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  background: '#E7EFE9',
                  color: '#465C4C',
                  marginBottom: '24px'
                }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5C7563' }} />
                {PROFILE.availability}
              </div>

              <h1
                className="font-serif-display"
                style={{
                  fontSize: 'clamp(42px, 5.4vw, 64px)',
                  lineHeight: 1.03,
                  letterSpacing: '-0.02em',
                  color: '#261f1d'
                }}
              >
                Thoughtful{' '}
                <span className="font-serif-italic" style={{ color: '#C26A5A' }}>
                  web & mobile
                </span>{' '}
                software, engineered to last.
              </h1>

              <p
                style={{
                  marginTop: '22px',
                  fontSize: '16.5px',
                  lineHeight: 1.72,
                  color: '#6e625d',
                  maxWidth: '540px'
                }}
              >
                I’m <strong style={{ color: '#261f1d', fontWeight: 600 }}>Devarshi Chokshi</strong> — a software
                developer with <strong style={{ color: '#261f1d', fontWeight: 600 }}>6 years of experience</strong>{' '}
                building React.js & Angular web platforms, React Native mobile apps, and Java microservice integrations.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href="#enquire" className="pill-btn pill-primary">
                Start a Project <ArrowUpRight size={15} />
              </a>
              <a href="#work" className="pill-btn pill-ghost">
                View Selected Work
              </a>
            </div>

            {/* Clean Open Metrics Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '20px',
                paddingTop: '24px',
                marginTop: '6px',
                borderTop: '1px solid rgba(38, 31, 29, 0.1)'
              }}
            >
              <StatCell value="6+ Years" label="Production Engineering" />
              <StatCell value="Web & Mobile" label="Angular, React & Native" />
              <StatCell value="End-to-End" label="APIs, Jest & Datadog" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="col-5"
          >
            <InteractivePhoneCard />
          </motion.div>
        </section>

        {/* OPEN MARQUEE BAND */}
        <section
          style={{
            marginTop: '72px',
            padding: '16px 0',
            overflow: 'hidden',
            borderTop: '1px solid rgba(38, 31, 29, 0.09)',
            borderBottom: '1px solid rgba(38, 31, 29, 0.09)'
          }}
        >
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-mono-tech"
                style={{
                  fontSize: '11.5px',
                  letterSpacing: '0.08em',
                  color: idx % 3 === 0 ? '#C26A5A' : '#6e625d',
                  padding: '0 26px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '22px'
                }}
              >
                {item}
                <span style={{ color: 'rgba(38, 31, 29, 0.2)' }}>•</span>
              </span>
            ))}
          </div>
        </section>

        {/* SELECTED WORK — OPEN EDITORIAL GRID (NO BOX CLUTTER) */}
        <section id="work" style={{ marginTop: '88px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '36px',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div>
              <span className="font-mono-tech" style={{ fontSize: '11px', color: '#C26A5A', letterSpacing: '0.08em' }}>
                01 / SELECTED WORK
              </span>
              <h2 className="font-serif-display" style={{ fontSize: 'clamp(32px, 4.2vw, 44px)', marginTop: '6px', color: '#261f1d' }}>
                Compact proof, <span className="font-serif-italic" style={{ color: '#C26A5A' }}>NDA-safe</span> delivery.
              </h2>
            </div>
            <span className="font-mono-tech" style={{ fontSize: '12px', color: '#6e625d' }}>
              Click any project to read the case study
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px 44px'
            }}
          >
            {CASE_STUDIES.map((study, index) => (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                onClick={() => setSelectedStudy(study)}
                style={{
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(38, 31, 29, 0.14)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '18px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <span className="font-mono-tech" style={{ fontSize: '11px', color: study.accent, letterSpacing: '0.06em', fontWeight: 500 }}>
                      {study.tag}
                    </span>
                    <span className="font-mono-tech" style={{ fontSize: '11px', color: '#8a7e78' }}>
                      {study.year}
                    </span>
                  </div>

                  <h3 className="font-serif-display" style={{ fontSize: '28px', lineHeight: 1.18, color: '#261f1d' }}>
                    {study.title}
                  </h3>
                  <p style={{ fontSize: '15px', color: '#6e625d', marginTop: '10px', lineHeight: 1.65 }}>
                    {study.subtitle}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', paddingTop: '4px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                    {study.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech"
                        style={{
                          fontSize: '11px',
                          padding: '5px 10px',
                          borderRadius: '999px',
                          background: '#f3ece4',
                          color: '#3a302d'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span
                    className="font-mono-tech"
                    style={{
                      fontSize: '12px',
                      color: study.accent,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontWeight: 500
                    }}
                  >
                    Read Study <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SERVICES & TOOLKIT — OPEN BREATHABLE SPLIT */}
        <section
          id="services"
          style={{
            marginTop: '96px',
            paddingTop: '56px',
            borderTop: '1px solid rgba(38, 31, 29, 0.1)'
          }}
          className="bento-grid"
        >
          <div className="col-7" style={{ paddingRight: '12px' }}>
            <div style={{ marginBottom: '24px' }}>
              <span className="font-mono-tech" style={{ fontSize: '11px', color: '#5C7563', letterSpacing: '0.08em' }}>
                02 / FREELANCE SERVICES
              </span>
              <h2 className="font-serif-display" style={{ fontSize: '34px', marginTop: '6px', color: '#261f1d' }}>
                How we can <span className="font-serif-italic" style={{ color: '#C26A5A' }}>work together</span>
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {SERVICES.map((srv, idx) => {
                const active = idx === activeServiceIdx;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    style={{
                      padding: '10px 16px',
                      borderRadius: '999px',
                      cursor: 'pointer',
                      border: active ? '1px solid #C26A5A' : '1px solid rgba(38, 31, 29, 0.12)',
                      background: active ? '#F6E5E1' : 'transparent',
                      color: active ? '#C26A5A' : '#3a302d',
                      fontSize: '13.5px',
                      fontWeight: active ? 600 : 500,
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {srv.title}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              style={{ paddingTop: '8px' }}
            >
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#3a302d', maxWidth: '540px' }}>{activeService.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
                {activeService.deliverables.map((d) => (
                  <span
                    key={d}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#ffffff',
                      border: '1px solid rgba(38, 31, 29, 0.08)',
                      color: '#261f1d'
                    }}
                  >
                    <Check size={13} color="#5C7563" /> {d}
                  </span>
                ))}
              </div>
              <div className="font-mono-tech" style={{ fontSize: '12px', color: '#6e625d', marginTop: '18px' }}>
                IDEAL FOR: <span style={{ color: '#261f1d', fontWeight: 500 }}>{activeService.idealFor}</span>
              </div>
            </motion.div>
          </div>

          <div id="stack" className="col-5" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <span className="font-mono-tech" style={{ fontSize: '11px', color: '#C26A5A', letterSpacing: '0.08em' }}>
                03 / CORE TOOLKIT
              </span>
              <h2 className="font-serif-display" style={{ fontSize: '30px', marginTop: '6px', color: '#261f1d' }}>
                Everyday stack
              </h2>
            </div>

            <div style={{ display: 'grid', gap: '18px' }}>
              {STACK_GROUPS.map((group) => (
                <div key={group.label} style={{ paddingBottom: '14px', borderBottom: '1px solid rgba(38, 31, 29, 0.08)' }}>
                  <div className="font-mono-tech" style={{ fontSize: '11px', color: '#6e625d', marginBottom: '9px' }}>
                    {group.label}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono-tech"
                        style={{
                          fontSize: '11.5px',
                          padding: '5px 11px',
                          borderRadius: '999px',
                          background: '#f3ece4',
                          color: '#261f1d'
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: '#5C7563', lineHeight: 1.5 }}>
              <Sparkles size={16} style={{ flexShrink: 0 }} />
              <span>AI-assisted workflows with Claude Code for faster prototyping & Jest coverage.</span>
            </div>
          </div>
        </section>

        {/* ENQUIRY SECTION */}
        <section
          id="enquire"
          style={{
            marginTop: '96px',
            paddingTop: '56px',
            borderTop: '1px solid rgba(38, 31, 29, 0.1)'
          }}
        >
          <div className="bento-grid" style={{ alignItems: 'start', gap: '36px' }}>
            <div className="col-5">
              <span
                className="font-mono-tech"
                style={{
                  fontSize: '11px',
                  color: '#C26A5A',
                  letterSpacing: '0.08em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <HeartHandshake size={14} /> 04 / START A CONVERSATION
              </span>
              <h2 className="font-serif-display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.08, marginTop: '8px', color: '#261f1d' }}>
                Have a{' '}
                <span className="font-serif-italic" style={{ color: '#C26A5A' }}>
                  project
                </span>{' '}
                in mind?
              </h2>
              <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.7, color: '#6e625d' }}>
                Whether it’s a web platform, a React Native mobile app, API integration, or frontend maintenance — share a
                short brief and Devarshi will reply within 24 hours.
              </p>

              <div style={{ marginTop: '26px' }}>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="pill-btn pill-ghost">
                  <Linkedin size={15} /> Connect on LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {SHOW_ENQUIRY_FORM ? (
              <form
                onSubmit={handleEnquire}
                className="col-7"
                style={{
                  display: 'grid',
                  gap: '14px',
                  background: '#ffffff',
                  padding: '28px',
                  borderRadius: '24px',
                  border: '1px solid rgba(38, 31, 29, 0.08)',
                  boxShadow: '0 16px 40px -22px rgba(38, 31, 29, 0.1)'
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {PROJECT_TYPES.map((type) => {
                    const selected = projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className="font-mono-tech"
                        style={{
                          fontSize: '11.5px',
                          padding: '8px 13px',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          border: selected ? '1px solid #C26A5A' : '1px solid rgba(38, 31, 29, 0.12)',
                          background: selected ? '#F6E5E1' : '#faf6f1',
                          color: selected ? '#C26A5A' : '#6e625d',
                          fontWeight: selected ? 500 : 400
                        }}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    style={inputStyle}
                  />
                </div>

                <select value={timeline} onChange={(e) => setTimeline(e.target.value)} style={inputStyle}>
                  <option value="ASAP (1–2 weeks)">Timeline: ASAP (1–2 weeks)</option>
                  <option value="2–4 weeks">Timeline: 2–4 weeks</option>
                  <option value="1–3 months">Timeline: 1–3 months</option>
                  <option value="Flexible">Timeline: Flexible</option>
                </select>

                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly describe your web app, mobile app, or engineering needs..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginTop: '4px' }}>
                  <button type="submit" disabled={submitting} className="pill-btn pill-primary">
                    {submitting ? 'Preparing...' : 'Send Project Brief'} <Send size={14} />
                  </button>

                  {submitResult && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '13.5px', color: submitResult.ok ? '#5C7563' : '#C26A5A', fontWeight: 500 }}>
                        {submitResult.text}
                      </span>
                      {submitResult.staticFallback && (
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="pill-btn pill-ghost"
                          style={{ padding: '7px 13px', fontSize: '12px' }}
                        >
                          <Copy size={13} /> {copiedBrief ? 'Copied!' : 'Copy Brief'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </form>
            ) : (
              <div
                className="col-7"
                style={{
                  display: 'grid',
                  gap: '14px',
                  background: '#ffffff',
                  padding: '28px',
                  borderRadius: '24px',
                  border: '1px solid rgba(38, 31, 29, 0.08)',
                  boxShadow: '0 16px 40px -22px rgba(38, 31, 29, 0.1)'
                }}
              >
                <div className="font-mono-tech" style={{ fontSize: '11px', color: '#5C7563', letterSpacing: '0.06em' }}>
                  DIRECT CHANNELS · REPLIES WITHIN 24 HOURS
                </div>

                <a
                  href="mailto:shahdevarshib@gmail.com"
                  style={contactRowStyle}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ ...iconBadgeStyle, background: '#F6E5E1', color: '#C26A5A' }}>
                      <Mail size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6e625d' }}>Email</div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#261f1d' }}>shahdevarshib@gmail.com</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#6e625d" />
                </a>

                <a
                  href="https://wa.me/916352253561"
                  target="_blank"
                  rel="noreferrer"
                  style={contactRowStyle}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ ...iconBadgeStyle, background: '#E7EFE9', color: '#5C7563' }}>
                      <MessageCircle size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6e625d' }}>WhatsApp</div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#261f1d' }}>+91 6352253561</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#6e625d" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  style={contactRowStyle}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ ...iconBadgeStyle, background: '#f3ece4', color: '#261f1d' }}>
                      <Linkedin size={16} />
                    </span>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6e625d' }}>LinkedIn</div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#261f1d' }}>Devarshi Chokshi</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#6e625d" />
                </a>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer
        className="container"
        style={{
          marginTop: '64px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(38, 31, 29, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '13px',
          color: '#8a7e78'
        }}
      >
        <span>© {new Date().getFullYear()} Devarshi Chokshi · Built with React & Node</span>
        <span>Enterprise case studies presented at architectural level to respect NDA confidentiality.</span>
      </footer>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </div>
  );
}

function StatCell({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif-display" style={{ fontSize: '25px', color: '#261f1d' }}>
        {value}
      </div>
      <div className="font-mono-tech" style={{ fontSize: '10.5px', color: '#6e625d', marginTop: '3px' }}>
        {label}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 15px',
  borderRadius: '14px',
  border: '1px solid rgba(38, 31, 29, 0.12)',
  background: '#faf6f1',
  color: '#261f1d',
  fontSize: '14px',
  fontFamily: 'inherit',
  outline: 'none'
};

const contactRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '14px 16px',
  borderRadius: '16px',
  background: '#faf6f1',
  border: '1px solid rgba(38, 31, 29, 0.08)',
  textDecoration: 'none',
  transition: 'border-color 0.2s ease'
};

const iconBadgeStyle: React.CSSProperties = {
  width: '38px',
  height: '38px',
  borderRadius: '12px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
};

export default App;
