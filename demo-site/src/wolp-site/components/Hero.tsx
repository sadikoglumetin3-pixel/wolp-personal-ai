import type { CSSProperties } from "react";
import { heroContent as defaultHeroContent } from "../content";
import { getStaggerDelay } from "../animations";
import type { ButtonVariant, CallToAction, HeroContent } from "../types";

export interface HeroProps {
  content?: HeroContent;
  className?: string;
}

type UnknownRecord = Readonly<Record<string, unknown>>;

interface NormalizedAction {
  label: string;
  href: string;
  variant: ButtonVariant;
  ariaLabel?: string;
}

function toRecord(value: unknown): UnknownRecord {
  return typeof value === "object" && value !== null
    ? (value as UnknownRecord)
    : {};
}

function readString(
  source: UnknownRecord,
  keys: readonly string[],
  fallback = "",
): string {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === "string" && value.trim().length > 0) {
      return value;
    }
  }

  return fallback;
}

function readStringList(
  source: UnknownRecord,
  keys: readonly string[],
): readonly string[] {
  for (const key of keys) {
    const value = source[key];

    if (Array.isArray(value)) {
      return value.filter(
        (item): item is string =>
          typeof item === "string" && item.trim().length > 0,
      );
    }
  }

  return [];
}

function normalizeAction(
  value: CallToAction | unknown,
  fallbackVariant: ButtonVariant,
): NormalizedAction | null {
  const action = toRecord(value);
  const label = readString(action, ["label", "text", "title"]);
  const href = readString(action, ["href", "url", "target"]);

  if (!label || !href) {
    return null;
  }

  const rawVariant = readString(action, ["variant"]);
  const variant: ButtonVariant =
    rawVariant === "primary" ||
    rawVariant === "secondary" ||
    rawVariant === "text"
      ? rawVariant
      : fallbackVariant;
  const ariaLabel = readString(action, ["ariaLabel", "accessibleLabel"]);

  return {
    label,
    href,
    variant,
    ...(ariaLabel ? { ariaLabel } : {}),
  };
}

function getActions(content: UnknownRecord): readonly NormalizedAction[] {
  const actionCandidates = content.actions;

  if (Array.isArray(actionCandidates)) {
    return actionCandidates
      .map((action, index) =>
        normalizeAction(action, index === 0 ? "primary" : "secondary"),
      )
      .filter((action): action is NormalizedAction => action !== null);
  }

  const primaryAction =
    content.primaryAction ?? content.primaryCta ?? content.primaryCTA;
  const secondaryAction =
    content.secondaryAction ?? content.secondaryCta ?? content.secondaryCTA;

  return [
    normalizeAction(primaryAction, "primary"),
    normalizeAction(secondaryAction, "secondary"),
  ].filter((action): action is NormalizedAction => action !== null);
}

function actionClassName(variant: ButtonVariant): string {
  return `wolp-button wolp-button--${variant}`;
}

export function Hero({
  content = defaultHeroContent,
  className,
}: HeroProps) {
  const hero = toRecord(content);
  const eyebrow = readString(hero, ["eyebrow", "kicker", "overline"]);
  const title = readString(hero, ["title", "heading"]);
  const highlightedTitle = readString(hero, [
    "highlightedTitle",
    "highlight",
    "accentTitle",
  ]);
  const description = readString(hero, [
    "description",
    "intro",
    "subtitle",
  ]);
  const actions = getActions(hero);
  const trustPoints = readStringList(hero, [
    "trustPoints",
    "highlights",
    "benefits",
  ]);
  const visualLabel = readString(
    hero,
    ["visualLabel", "previewLabel"],
    "Wolp ürün ekosistemi",
  );
  const sectionClassName = ["wolp-hero", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={sectionClassName}
      id="baslangic"
      aria-labelledby="wolp-hero-title"
    >
      <div className="wolp-hero__glow" aria-hidden="true" />
      <div className="wolp-container wolp-hero__layout">
        <div className="wolp-hero__content">
          {eyebrow ? (
            <p
              className="wolp-eyebrow wolp-reveal wolp-reveal--fade"
              style={
                {
                  "--wolp-stagger-delay": `${getStaggerDelay(0)}ms`,
                } as CSSProperties
              }
            >
              <span aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}

          <h1
            className="wolp-hero__title wolp-reveal wolp-reveal--up"
            id="wolp-hero-title"
            style={
              {
                "--wolp-stagger-delay": `${getStaggerDelay(1)}ms`,
              } as CSSProperties
            }
          >
            {title}
            {highlightedTitle ? (
              <span className="wolp-hero__title-accent">
                {highlightedTitle}
              </span>
            ) : null}
          </h1>

          {description ? (
            <p
              className="wolp-hero__description wolp-reveal wolp-reveal--up"
              style={
                {
                  "--wolp-stagger-delay": `${getStaggerDelay(2)}ms`,
                } as CSSProperties
              }
            >
              {description}
            </p>
          ) : null}

          {actions.length > 0 ? (
            <div
              className="wolp-hero__actions wolp-reveal wolp-reveal--up"
              style={
                {
                  "--wolp-stagger-delay": `${getStaggerDelay(3)}ms`,
                } as CSSProperties
              }
            >
              {actions.map((action) => (
                <a
                  className={actionClassName(action.variant)}
                  href={action.href}
                  aria-label={action.ariaLabel}
                  key={`${action.href}-${action.label}`}
                >
                  <span>{action.label}</span>
                  <span className="wolp-button__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          ) : null}

          {trustPoints.length > 0 ? (
            <ul
              className="wolp-hero__trust wolp-reveal wolp-reveal--fade"
              aria-label="Wolp avantajları"
              style={
                {
                  "--wolp-stagger-delay": `${getStaggerDelay(4)}ms`,
                } as CSSProperties
              }
            >
              {trustPoints.map((point) => (
                <li key={point}>
                  <span aria-hidden="true">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div
          className="wolp-hero__visual wolp-reveal wolp-reveal--scale"
          role="img"
          aria-label={visualLabel}
          style={
            {
              "--wolp-stagger-delay": `${getStaggerDelay(2)}ms`,
            } as CSSProperties
          }
        >
          <div className="wolp-hero__orb" aria-hidden="true">
            <span className="wolp-hero__orb-ring wolp-hero__orb-ring--outer" />
            <span className="wolp-hero__orb-ring wolp-hero__orb-ring--middle" />
            <span className="wolp-hero__orb-core">W</span>
          </div>
          <div className="wolp-hero__signal wolp-hero__signal--top" aria-hidden="true">
            <span />
            Bağlı sistemler
          </div>
          <div
            className="wolp-hero__signal wolp-hero__signal--bottom"
            aria-hidden="true"
          >
            <span />
            Tek merkez
          </div>
        </div>
      </div>

      <a
        className="wolp-hero__scroll-cue"
        href="#urunler"
        aria-label="Ürünler bölümüne geç"
      >
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
