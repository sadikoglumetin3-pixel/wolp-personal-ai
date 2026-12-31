import React from 'react';
import '../theme.css';
import { WolpButton } from './WolpButton';
import type { SectionId } from '../types';

export interface WolpHeroProps {
  title: string;
  eyebrow?: string;
  description: string;
  primaryActionLabel: string;
  secondaryActionLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  primaryTargetId?: SectionId;
  secondaryTargetId?: SectionId;
  stats?: Array<{ label: string; value: string }>;
}

export function WolpHero({
  title,
  eyebrow = 'Wolp Group',
  description,
  primaryActionLabel,
  secondaryActionLabel = 'Daha fazlasını keşfet',
  onPrimaryAction,
  onSecondaryAction,
  primaryTargetId = 'products',
  secondaryTargetId = 'about',
  stats = [],
}: WolpHeroProps) {
  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="wolp-section" aria-labelledby="wolp-hero-title">
      <div className="wolp-container" style={{ position: 'relative' }}>
        <div className="wolp-grid" style={{ gap: '1.6rem' }}>
          <div className="wolp-kicker wolp-fade-up" style={{ width: 'fit-content' }}>
            {eyebrow}
          </div>

          <div className="wolp-grid" style={{ gap: '1.2rem', maxWidth: '48rem' }}>
            <h1 id="wolp-hero-title" className="wolp-title wolp-fade-up" style={{ animationDelay: '90ms' }}>
              {title}
            </h1>
            <p className="wolp-lead wolp-fade-up" style={{ animationDelay: '150ms' }}>
              {description}
            </p>
          </div>

          <div
            className="wolp-fade-up"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem',
              alignItems: 'center',
              animationDelay: '220ms',
            }}
          >
            <WolpButton
              size="lg"
              onClick={() => {
                if (onPrimaryAction) onPrimaryAction();
                else scrollToSection(primaryTargetId);
              }}
            >
              {primaryActionLabel}
            </WolpButton>
            <WolpButton
              variant="secondary"
              size="lg"
              onClick={() => {
                if (onSecondaryAction) onSecondaryAction();
                else scrollToSection(secondaryTargetId);
              }}
            >
              {secondaryActionLabel}
            </WolpButton>
          </div>

          {stats.length > 0 ? (
            <div
              className="wolp-grid wolp-fade-up"
              style={{
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '0.9rem',
                marginTop: '0.7rem',
                animationDelay: '280ms',
              }}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="wolp-surface"
                  style={{ padding: '1rem 1.1rem', borderRadius: 'var(--wolp-radius-lg)' }}
                >
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.04em' }}>{stat.value}</div>
                  <div style={{ marginTop: '0.4rem', color: 'var(--wolp-text-muted)', fontSize: '0.92rem' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
