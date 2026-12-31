import React from 'react';
import '../theme.css';
import type { SocialLink } from '../types';

export interface WolpFooterProps {
  companyName?: string;
  description?: string;
  links?: SocialLink[];
  copyright?: string;
}

export function WolpFooter({
  companyName = 'Wolp Group',
  description = 'Minimal, güvenilir ve modern dijital deneyimler.',
  links = [],
  copyright,
}: WolpFooterProps) {
  return (
    <footer className="wolp-section" style={{ paddingBottom: '2.5rem' }}>
      <div className="wolp-container">
        <div className="wolp-surface" style={{ padding: '1.25rem', borderRadius: 'var(--wolp-radius-xl)' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: '1.25rem',
              alignItems: 'start',
            }}
          >
            <div>
              <div className="wolp-kicker" style={{ marginBottom: '0.8rem' }}>
                {companyName}
              </div>
              <p className="wolp-lead" style={{ margin: 0, maxWidth: '42ch', fontSize: '0.98rem' }}>
                {description}
              </p>
            </div>

            <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'end' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'flex-end' }}>
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    style={{
                      color: 'var(--wolp-text-soft)',
                      textDecoration: 'none',
                      padding: '0.45rem 0.7rem',
                      borderRadius: '999px',
                      border: '1px solid var(--wolp-border)',
                      background: 'rgba(255,255,255,0.03)',
                      transition: 'transform var(--wolp-transition), border-color var(--wolp-transition), color var(--wolp-transition)',
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.transform = 'translateY(-1px)';
                      event.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)';
                      event.currentTarget.style.color = 'var(--wolp-text)';
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.transform = 'translateY(0)';
                      event.currentTarget.style.borderColor = 'var(--wolp-border)';
                      event.currentTarget.style.color = 'var(--wolp-text-soft)';
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div style={{ color: 'var(--wolp-text-muted)', fontSize: '0.88rem', textAlign: 'right' }}>
                {copyright ?? `© ${new Date().getFullYear()} ${companyName}. Tüm hakları saklıdır.`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
