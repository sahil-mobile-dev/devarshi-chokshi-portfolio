import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Smartphone, ServerCog, CheckCircle2 } from 'lucide-react';

const CAPABILITIES = [
  {
    id: 'web',
    label: 'Web Apps',
    badge: 'Angular & React.js',
    title: 'Scalable Web Platforms',
    metric: 'Portals, Admin & E-Commerce',
    items: ['Clean TypeScript component systems', 'Complex forms & role-based workflows', 'Responsive, accessible interfaces'],
    accent: '#C26A5A',
    soft: '#F6E5E1',
    icon: Globe
  },
  {
    id: 'mobile',
    label: 'Mobile',
    badge: 'React Native',
    title: 'iOS & Android Apps',
    metric: 'Cross-Platform Production',
    items: ['Native-feel navigation & gestures', 'Consistent web-to-mobile logic', 'Offline-safe state & error handling'],
    accent: '#5C7563',
    soft: '#E7EFE9',
    icon: Smartphone
  },
  {
    id: 'api',
    label: 'APIs & QA',
    badge: 'Microservices · Jest · Datadog',
    title: 'Reliable End-to-End Delivery',
    metric: 'Java REST · Testing · AI Ops',
    items: ['Java microservice REST integration', 'Jest & React Testing Library suites', 'Datadog monitoring & Claude Code'],
    accent: '#8B5E72',
    soft: '#F1E8ED',
    icon: ServerCog
  }
];

export function InteractivePhoneCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAPABILITIES[activeIdx];
  const Icon = current.icon;

  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid rgba(38, 31, 29, 0.09)',
        borderRadius: '26px',
        padding: '28px',
        boxShadow: '0 22px 50px -24px rgba(38, 31, 29, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '22px'
      }}
    >
      {/* Top Switcher */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '6px',
          padding: '5px',
          borderRadius: '999px',
          background: '#f3ece4'
        }}
      >
        {CAPABILITIES.map((cap, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={cap.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="font-mono-tech"
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '9px 8px',
                borderRadius: '999px',
                fontSize: '11.5px',
                fontWeight: 500,
                background: active ? '#ffffff' : 'transparent',
                color: active ? cap.accent : '#6e625d',
                boxShadow: active ? '0 4px 12px rgba(38,31,29,0.08)' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              {cap.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Content */}
      <div style={{ minHeight: '215px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span
                className="font-mono-tech"
                style={{
                  fontSize: '11px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  background: current.soft,
                  color: current.accent,
                  fontWeight: 500
                }}
              >
                {current.badge}
              </span>
              <Icon size={17} color={current.accent} />
            </div>

            <div className="font-serif-display" style={{ fontSize: '28px', lineHeight: 1.14, color: '#261f1d' }}>
              {current.title}
            </div>
            <div className="font-mono-tech" style={{ fontSize: '11.5px', color: '#6e625d', marginTop: '4px', marginBottom: '18px' }}>
              {current.metric}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
              {current.items.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '14px',
                    color: '#3a302d',
                    paddingBottom: '10px',
                    borderBottom: '1px solid rgba(38, 31, 29, 0.06)'
                  }}
                >
                  <CheckCircle2 size={15} color={current.accent} style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
