import React from 'react';
import '../theme.css';

export interface WolpBackgroundProps {
  className?: string;
  showTopGlow?: boolean;
  showMidGlow?: boolean;
  showBottomGlow?: boolean;
}

export function WolpBackground({
  className,
  showTopGlow = true,
  showMidGlow = true,
  showBottomGlow = true,
}: WolpBackgroundProps) {
  return (
    <div className={['wolp-shell', className].filter(Boolean).join(' ')} aria-hidden="true">
      {showTopGlow ? <div className="wolp-ambient wolp-ambient--top" /> : null}
      {showMidGlow ? <div className="wolp-ambient wolp-ambient--mid" /> : null}
      {showBottomGlow ? <div className="wolp-ambient" /> : null}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 16%, transparent 84%, rgba(255,255,255,0.02) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
