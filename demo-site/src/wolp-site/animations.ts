import type { AnimationPreset } from "./types";

export const motionDurations = {
  instant: 120,
  fast: 220,
  normal: 480,
  slow: 760,
} as const;

export const motionEasings = {
  standard: "cubic-bezier(0.22, 1, 0.36, 1)",
  entrance: "cubic-bezier(0.16, 1, 0.3, 1)",
  exit: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

export const animationClassNames = {
  reveal: "wolp-reveal",
  visible: "is-visible",
  reducedMotion: "wolp-reduced-motion",
  stagger: "wolp-stagger",
} as const;

export const animationPresetClassNames: Readonly<Record<AnimationPreset, string>> = {
  "fade-up": "wolp-reveal--fade-up",
  "fade-in": "wolp-reveal--fade-in",
  "scale-in": "wolp-reveal--scale-in",
  "slide-left": "wolp-reveal--slide-left",
  "slide-right": "wolp-reveal--slide-right",
  none: "wolp-reveal--none",
};

export const revealObserverOptions: IntersectionObserverInit = {
  root: null,
  rootMargin: "0px 0px -12% 0px",
  threshold: 0.12,
};

export interface RevealOptions {
  readonly preset?: AnimationPreset;
  readonly delay?: number;
}

export interface RevealAttributes {
  readonly className: string;
  readonly style: Readonly<Record<"--wolp-reveal-delay", string>>;
  readonly "data-reveal": AnimationPreset;
}

export function getRevealAttributes({
  preset = "fade-up",
  delay = 0,
}: RevealOptions = {}): RevealAttributes {
  const safeDelay = Math.max(0, Math.min(delay, 1200));

  return {
    className: `${animationClassNames.reveal} ${animationPresetClassNames[preset]}`,
    style: { "--wolp-reveal-delay": `${safeDelay}ms` },
    "data-reveal": preset,
  };
}

export function getStaggerDelay(index: number, step = 90, maximum = 540): number {
  const safeIndex = Math.max(0, Math.floor(index));
  const safeStep = Math.max(0, step);
  const safeMaximum = Math.max(0, maximum);

  return Math.min(safeIndex * safeStep, safeMaximum);
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
