import React from 'react';
import '../theme.css';

export type WolpButtonVariant = 'primary' | 'secondary' | 'ghost';
export type WolpButtonSize = 'sm' | 'md' | 'lg';

export interface WolpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: WolpButtonVariant;
  size?: WolpButtonSize;
  loading?: boolean;
  href?: string;
}

const sizeStyles: Record<WolpButtonSize, React.CSSProperties> = {
  sm: { minHeight: '2.5rem', padding: '0.55rem 0.9rem', fontSize: '0.92rem' },
  md: { minHeight: '3rem', padding: '0.78rem 1.1rem', fontSize: '0.98rem' },
  lg: { minHeight: '3.45rem', padding: '0.95rem 1.35rem', fontSize: '1.02rem' },
};

const variantStyles: Record<WolpButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,255,255,0.88))',
    color: '#050505',
    borderColor: 'rgba(255,255,255,0.88)',
    boxShadow: '0 18px 40px rgba(255,255,255,0.08)',
  },
  secondary: {
    background: 'rgba(255,255,255,0.05)',
    color: 'rgba(255,255,255,0.94)',
    borderColor: 'rgba(255,255,255,0.14)',
  },
  ghost: {
    background: 'transparent',
    color: 'rgba(255,255,255,0.86)',
    borderColor: 'transparent',
  },
};

export function WolpButton({
  variant = 'primary',
  size = 'md',
  loading = false,
  href,
  className,
  children,
  disabled,
  type = 'button',
  onClick,
  ...rest
}: WolpButtonProps) {
  const sharedStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.6rem',
    borderRadius: '999px',
    border: '1px solid',
    fontWeight: 600,
    letterSpacing: '-0.01em',
    textDecoration: 'none',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'transform var(--wolp-transition), border-color var(--wolp-transition), background var(--wolp-transition), color var(--wolp-transition), box-shadow var(--wolp-transition)',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    outline: 'none',
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  const content = (
    <>
      {loading ? (
        <span
          aria-hidden="true"
          style={{
            width: '0.95rem',
            height: '0.95rem',
            borderRadius: '999px',
            border: '1.5px solid currentColor',
            borderTopColor: 'transparent',
            animation: 'wolp-spin 0.8s linear infinite',
          }}
        />
      ) : null}
      <span>{children}</span>
      <style>{`@keyframes wolp-spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );

  const hoverHandlers = {
    onMouseEnter: (event: React.MouseEvent<HTMLElement>) => {
      event.currentTarget.style.transform = 'translateY(-1px)';
    },
    onMouseLeave: (event: React.MouseEvent<HTMLElement>) => {
      event.currentTarget.style.transform = 'translateY(0)';
    },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      event.currentTarget.style.boxShadow = '0 0 0 4px rgba(255,255,255,0.12)';
    },
    onBlur: (event: React.FocusEvent<HTMLElement>) => {
      event.currentTarget.style.boxShadow = '';
    },
  };

  if (href) {
    return (
      <a
        className={className}
        href={href}
        style={sharedStyle}
        {...hoverHandlers}
        aria-disabled={disabled || loading}
        onClick={(event) => {
          if (disabled || loading) {
            event.preventDefault();
            return;
          }
          onClick?.(event as unknown as React.MouseEvent<HTMLButtonElement>);
        }}
        {...rest as React.AnchorHTMLAttributes<HTMLAnchorElement>}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={className}
      type={type}
      disabled={disabled || loading}
      style={sharedStyle}
      {...hoverHandlers}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
}
