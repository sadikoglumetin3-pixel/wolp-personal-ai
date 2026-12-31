export type SectionId = 'home' | 'products' | 'about' | 'contact';

export type ThemeMode = 'dark' | 'light';

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceLabel?: string;
  accent: string;
  features: ProductFeature[];
  ctaLabel: string;
  ctaHref: string;
}

export interface CompanyStat {
  label: string;
  value: string;
}

export interface ContentSection {
  id: SectionId;
  title: string;
  eyebrow: string;
  description: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface WolpContent {
  brand: {
    name: string;
    claim: string;
    subtitle: string;
  };
  nav: NavItem[];
  hero: {
    title: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  products: Product[];
  about: {
    section: ContentSection;
    paragraphs: string[];
    stats: CompanyStat[];
  };
  contact: {
    section: ContentSection;
    channels: ContactChannel[];
    note: string;
  };
}

export interface SectionTrackerState {
  activeSection: SectionId;
  setActiveSection: (section: SectionId) => void;
}
