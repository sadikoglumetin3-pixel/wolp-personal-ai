import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WolpPage } from '../layout/WolpPage';
import type { SectionId } from '../types';

const mockScrollIntoView = vi.fn();
const mockAddEventListener = vi.fn();
const mockRemoveEventListener = vi.fn();

function mockViewport(width = 390) {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    value: width,
  });

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? false : false,
      media: query,
      onchange: null,
      addEventListener: mockAddEventListener,
      removeEventListener: mockRemoveEventListener,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

function mockSectionScroll() {
  Element.prototype.scrollIntoView = mockScrollIntoView as unknown as typeof Element.prototype.scrollIntoView;
}

describe('WolpPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockViewport();
    mockSectionScroll();
  });

  it('ana bölümleri ve temel içerikleri render eder', () => {
    render(<WolpPage />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText(/Wolp Group/i)).toBeInTheDocument();
    expect(screen.getByText(/ürünler/i)).toBeInTheDocument();
    expect(screen.getByText(/hakkımızda/i)).toBeInTheDocument();
    expect(screen.getByText(/iletişim/i)).toBeInTheDocument();
  });

  it('gezinti butonları ilgili bölüme kaydırır', async () => {
    const user = userEvent.setup();
    const onSectionChange = vi.fn();
    render(<WolpPage onSectionChange={onSectionChange} />);

    const productsButton = screen.getByRole('button', { name: /ürünler/i });
    await user.click(productsButton);

    expect(mockScrollIntoView).toHaveBeenCalled();
    expect(onSectionChange).toHaveBeenCalledWith(expect.any(String) as SectionId);
  });

  it('iletişim çağrısı sayfa içi etkileşimi tetikler', async () => {
    const user = userEvent.setup();
    render(<WolpPage />);

    const contactButtons = screen.getAllByRole('button', { name: /iletişim/i });
    await user.click(contactButtons[0]);

    expect(mockScrollIntoView).toHaveBeenCalled();
  });
});
