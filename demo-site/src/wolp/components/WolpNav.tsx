import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SectionId } from '../types';
import { wolpStyles } from '../styles';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WolpButton } from './WolpButton';

export interface WolpNavProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onContactClick?: () => void;
}

const navItems: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'products', label: 'Ürünler' },
  { id: 'about', label: 'Hakkımızda' },
  { id: 'contact', label: 'İletişim' },
];

export function WolpNav({ activeSection, onNavigate, onContactClick }: WolpNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleNavigate = (section: SectionId) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navContent = (
    <>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Wolp Group ana sayfaya git"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover:scale-105">
            W
          </span>
          <span>Wolp Group</span>
        </button>
      </div>

      <div className="hidden items-center gap-2 md:flex" role="navigation" aria-label="Ana gezinme">
        {navItems.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`${wolpStyles.navLink} ${active ? wolpStyles.navLinkActive : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="hidden md:block">
        <WolpButton
          variant="primary"
          size="sm"
          onClick={() => {
            onContactClick?.();
            handleNavigate('contact');
          }}
        >
          Teklif Al
        </WolpButton>
      </div>

      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-black md:hidden"
        aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
        aria-expanded={mobileOpen}
        aria-controls="wolp-mobile-nav"
        onClick={() => setMobileOpen((value) => !value)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {prefersReducedMotion ? (
          <div className="flex w-full items-center justify-between gap-4">{navContent}</div>
        ) : (
          <motion.div
            className="flex w-full items-center justify-between gap-4"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {navContent}
          </motion.div>
        )}
      </div>

      <motion.div
        id="wolp-mobile-nav"
        className="overflow-hidden border-t border-white/10 md:hidden"
        initial={false}
        animate={mobileOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
        aria-hidden={!mobileOpen}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`${wolpStyles.navLink} justify-start ${active ? wolpStyles.navLinkActive : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </button>
            );
          })}
          <WolpButton
            variant="primary"
            className="mt-2 w-full"
            onClick={() => {
              onContactClick?.();
              handleNavigate('contact');
            }}
          >
            Teklif Al
          </WolpButton>
        </div>
      </motion.div>
    </header>
  );
}
