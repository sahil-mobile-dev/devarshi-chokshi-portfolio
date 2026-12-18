import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Layers, Target, Wrench, Sparkles } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';

interface Props {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (study) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(38, 31, 29, 0.36)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-card"
            style={{
              width: '100%',
              maxWidth: '660px',
              maxHeight: '88vh',
              overflowY: 'auto',
              padding: '32px',
              background: '#ffffff'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span
                    className="font-mono-tech"
                    style={{
                      fontSize: '11px',
                      color: study.accent,
                      letterSpacing: '0.06em',
                      fontWeight: 500
                    }}
                  >
                    {study.tag}
                  </span>
                  <span className="font-mono-tech" style={{ fontSize: '11px', color: '#8a7e78' }}>
                    · {study.year}
                  </span>
                </div>
                <h3 className="font-serif-display" style={{ fontSize: '32px', lineHeight: 1.12, color: '#261f1d' }}>
                  {study.title}
                </h3>
                <p style={{ color: '#6e625d', fontSize: '14.5px', marginTop: '6px' }}>{study.clientLabel}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                style={{
                  background: '#f3ece4',
                  border: '1px solid rgba(38,31,29,0.08)',
                  color: '#261f1d',
                  width: '38px',
                  height: '38px',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Confidentiality Notice */}
            <div
              style={{
                marginTop: '18px',
                padding: '11px 14px',
                borderRadius: '14px',
                background: '#faf6f1',
                border: '1px solid rgba(38,31,29,0.07)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                color: '#6e625d'
              }}
            >
              <Lock size={13} color={study.accent} style={{ flexShrink: 0 }} />
              <span>{study.ndaNote}</span>
            </div>

            {/* Stack Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '18px' }}>
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech"
                  style={{
                    fontSize: '11.5px',
                    padding: '5px 11px',
                    borderRadius: '999px',
                    background: '#f3ece4',
                    color: '#261f1d'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Structured Case Study */}
            <div style={{ display: 'grid', gap: '14px', marginTop: '24px' }}>
              <SectionBlock icon={<Layers size={14} color={study.accent} />} label="Context" text={study.context} />
              <SectionBlock icon={<Target size={14} color={study.accent} />} label="My Role" text={study.role} />
              <SectionBlock icon={<Wrench size={14} color={study.accent} />} label="Challenge" text={study.challenge} />
              <SectionBlock icon={<Sparkles size={14} color={study.accent} />} label="Solution" text={study.solution} />
              <div
                style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: '#e7efe9',
                  border: '1px solid rgba(92, 117, 99, 0.22)'
                }}
              >
                <div className="font-mono-tech" style={{ fontSize: '11px', color: '#465c4c', marginBottom: '5px', fontWeight: 600 }}>
                  OUTCOME
                </div>
                <p style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#261f1d' }}>{study.outcome}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SectionBlock({ icon, label, text }: { icon: React.ReactNode; label: string; text: string }) {
  return (
    <div
      style={{
        padding: '14px 16px',
        borderRadius: '16px',
        background: '#faf6f1',
        border: '1px solid rgba(38,31,29,0.06)'
      }}
    >
      <div
        className="font-mono-tech"
        style={{
          fontSize: '11px',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#6e625d',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '6px'
        }}
      >
        {icon}
        {label}
      </div>
      <p style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#261f1d' }}>{text}</p>
    </div>
  );
}
