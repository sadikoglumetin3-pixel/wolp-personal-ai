import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { ContactChannel, ContentSection } from '../types';
import { wolpStyles } from '../styles';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WolpButton } from './WolpButton';

export interface WolpContactProps {
  section: ContentSection;
  channels: ContactChannel[];
  onSubmitContact?: (data: { name: string; email: string; message: string }) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  email: <Mail className="h-4 w-4" />,
  phone: <Phone className="h-4 w-4" />,
  location: <MapPin className="h-4 w-4" />,
};

export function WolpContact({ section, channels, onSubmitContact }: WolpContactProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const canSubmit = name.trim().length > 1 && email.includes('@') && message.trim().length > 10;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmitContact?.({ name: name.trim(), email: email.trim(), message: message.trim() });
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/10 bg-black py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className={wolpStyles.sectionEyebrow}>İletişim</p>
          <h2 className={wolpStyles.sectionTitle}>{section.title}</h2>
          <p className={wolpStyles.sectionLead}>{section.description}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {channels.map((channel, index) => {
              const item = (
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-white">
                      {iconMap[channel.type] ?? <ArrowUpRight className="h-4 w-4" />}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">{channel.label}</p>
                      <p className="text-sm text-white/60">{channel.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
              );

              if (prefersReducedMotion) {
                return <div key={channel.label}>{item}</div>;
              }

              return (
                <motion.div
                  key={channel.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
                >
                  {item}
                </motion.div>
              );
            })}
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="wolp-name" className="mb-2 block text-sm font-medium text-white/80">
                  Ad Soyad
                </label>
                <input
                  id="wolp-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-white/25 focus:ring-2 focus:ring-white/20"
                  placeholder="Adınız"
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="wolp-email" className="mb-2 block text-sm font-medium text-white/80">
                  E-posta
                </label>
                <input
                  id="wolp-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-white/25 focus:ring-2 focus:ring-white/20"
                  placeholder="ornek@firma.com"
                  autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="wolp-message" className="mb-2 block text-sm font-medium text-white/80">
                  Mesaj
                </label>
                <textarea
                  id="wolp-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[140px] w-full resize-y rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-white/25 focus:ring-2 focus:ring-white/20"
                  placeholder="Projenizi kısaca anlatın..."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-white/55">Gönder butonu yerel olarak çalışır ve isteğe bağlı callback ile bağlanabilir.</p>
                <WolpButton type="submit" variant="primary" disabled={!canSubmit}>
                  Mesaj Gönder
                </WolpButton>
              </div>

              {submitted ? (
                <p className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                  Mesajınız alındı. En kısa sürede dönüş yapılacaktır.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
