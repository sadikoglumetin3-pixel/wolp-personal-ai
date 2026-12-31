export const wolpStyles = {
  colors: {
    background: '#050505',
    surface: '#0c0c0c',
    surfaceElevated: '#121212',
    text: '#f5f5f5',
    textMuted: 'rgba(245,245,245,0.72)',
    border: 'rgba(255,255,255,0.10)',
    borderStrong: 'rgba(255,255,255,0.18)',
    accent: '#ffffff',
    accentMuted: 'rgba(255,255,255,0.82)',
    shadow: 'rgba(0,0,0,0.45)'
  },
  gradients: {
    heroGlow:
      'radial-gradient(circle at top, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 28%, rgba(0,0,0,0) 68%)',
    cardGlow:
      'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)'
  },
  radius: {
    xl: '28px',
    lg: '20px',
    md: '16px',
    sm: '12px'
  },
  spacing: {
    sectionY: 'clamp(4rem, 8vw, 7rem)',
    sectionX: 'clamp(1rem, 4vw, 2rem)',
    card: '1.25rem'
  },
  typography: {
    title: 'clamp(2.4rem, 6vw, 5.5rem)',
    sectionTitle: 'clamp(1.6rem, 3vw, 2.75rem)',
    body: 'clamp(1rem, 1.5vw, 1.1rem)',
    small: '0.925rem'
  },
  motion: {
    fast: '180ms ease',
    medium: '320ms ease',
    slow: '520ms ease'
  }
} as const;

export type WolpStyles = typeof wolpStyles;
