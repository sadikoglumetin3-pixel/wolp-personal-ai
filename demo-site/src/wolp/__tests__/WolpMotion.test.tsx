import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WolpBackground } from '../components/WolpBackground';
import { useReducedMotion } from '../hooks/useReducedMotion';

vi.mock('../hooks/useReducedMotion', () => ({
  useReducedMotion: vi.fn(),
}));

describe('Wolp motion', () => {
  it('azaltılmış hareket tercihinde animasyon katmanlarını sadeleştirir', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);

    render(<WolpBackground />);

    const background = screen.getByTestId('wolp-background');
    expect(background).toBeInTheDocument();
    expect(background).toHaveAttribute('data-reduced-motion', 'true');
  });

  it('normal durumda hareket efektlerini etkin bırakır', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);

    render(<WolpBackground />);

    const background = screen.getByTestId('wolp-background');
    expect(background).toHaveAttribute('data-reduced-motion', 'false');
  });
});
