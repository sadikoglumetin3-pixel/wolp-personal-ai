export type SectionId = "urunler" | "hakkimizda" | "iletisim";

export type AnimationPreset =
  | "fade-up"
  | "fade-in"
  | "scale-in"
  | "slide-left"
  | "slide-right"
  | "none";

export type ButtonVariant = "primary" | "secondary" | "text";

export interface NavigationItem {
  readonly label: string;
  readonly href: `#${SectionId}`;
}

export interface CallToAction {
  readonly label: string;
  readonly href: string;
  readonly variant: ButtonVariant;
  readonly ariaLabel?: string;
  readonly external?: boolean;
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly highlightedTitle: string;
  readonly description: string;
  readonly primaryAction: CallToAction;
  readonly secondaryAction: CallToAction;
  readonly proofPoints: readonly string[];
}

export interface Product {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly status: string;
  readonly accent: "violet" | "blue" | "silver";
}

export interface SectionHeading {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

export interface CompanyValue {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutContent {
  readonly heading: SectionHeading;
  readonly statement: string;
  readonly values: readonly CompanyValue[];
}

export interface ContactField {
  readonly id: string;
  readonly name: string;
  readonly label: string;
  readonly type: "text" | "email" | "textarea";
  readonly autoComplete?: string;
  readonly placeholder: string;
  readonly required: boolean;
}

export interface ContactLink {
  readonly label: string;
  readonly href: string;
}

export interface ContactContent {
  readonly heading: SectionHeading;
  readonly prompt: string;
  readonly links: readonly ContactLink[];
  readonly fields: readonly ContactField[];
  readonly submitLabel: string;
  readonly successMessage: string;
  readonly privacyNote: string;
}

export interface FooterLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface FooterContent {
  readonly tagline: string;
  readonly backToTopLabel: string;
  readonly links: readonly FooterLink[];
}

export interface WolpSiteContent {
  readonly brandName: string;
  readonly navigation: readonly NavigationItem[];
  readonly hero: HeroContent;
  readonly productsHeading: SectionHeading;
  readonly products: readonly Product[];
  readonly about: AboutContent;
  readonly contact: ContactContent;
  readonly footer: FooterContent;
}

export interface SectionShellProps {
  readonly id: SectionId;
  readonly heading: SectionHeading;
  readonly className?: string;
  readonly children: React.ReactNode;
}
