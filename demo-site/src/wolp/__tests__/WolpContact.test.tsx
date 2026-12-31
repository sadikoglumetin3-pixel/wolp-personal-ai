import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WolpContact } from '../components/WolpContact';
import type { ContactChannel } from '../types';

const channels: ContactChannel[] = [
  {
    label: 'E-posta',
    value: 'hello@wolpgroup.com',
    href: 'mailto:hello@wolpgroup.com',
  },
  {
    label: 'Telefon',
    value: '+90 212 000 00 00',
    href: 'tel:+902120000000',
  },
];

describe('WolpContact', () => {
  it('iletişim kanallarını ve formu erişilebilir biçimde gösterir', () => {
    render(<WolpContact section={{ id: 'contact', title: 'İletişim', body: 'Bize ulaşın.' }} channels={channels} onSubmitContact={vi.fn()} />);

    expect(screen.getByRole('heading', { name: /iletişim/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /hello@wolpgroup.com/i })).toHaveAttribute('href', 'mailto:hello@wolpgroup.com');
    expect(screen.getByRole('link', { name: /\+90 212 000 00 00/i })).toHaveAttribute('href', 'tel:+902120000000');
    expect(screen.getByRole('button', { name: /gönder/i })).toBeInTheDocument();
  });

  it('form gönderimini callback ile bildirir', async () => {
    const user = userEvent.setup();
    const onSubmitContact = vi.fn();

    render(<WolpContact section={{ id: 'contact', title: 'İletişim', body: 'Bize ulaşın.' }} channels={channels} onSubmitContact={onSubmitContact} />);

    await user.type(screen.getByLabelText(/ad/i), 'Ada');
    await user.type(screen.getByLabelText(/e-posta/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/mesaj/i), 'Merhaba, görüşmek istiyorum.');
    await user.click(screen.getByRole('button', { name: /gönder/i }));

    expect(onSubmitContact).toHaveBeenCalledTimes(1);
    expect(onSubmitContact).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Ada',
        email: 'ada@example.com',
        message: 'Merhaba, görüşmek istiyorum.',
      }),
    );
  });
});
