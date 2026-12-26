import { contactContent } from "../content";
import type { ContactContent } from "../types";

export interface ContactSectionProps {
  content?: ContactContent;
  className?: string;
}

type UnknownRecord = Readonly<Record<string, unknown>>;

interface NormalizedHeading {
  eyebrow?: string;
  title: string;
  description?: string;
}

interface NormalizedContactField {
  label: string;
  value: string;
  href?: string;
  description?: string;
}

interface NormalizedAction {
  label: string;
  href: string;
}

function asRecord(value: unknown): UnknownRecord {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as UnknownRecord;
  }

  return {};
}

function readString(record: UnknownRecord, keys: readonly string[]): string | undefined {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function normalizeHeading(record: UnknownRecord): NormalizedHeading {
  const heading = asRecord(record.heading);

  return {
    eyebrow: readString(heading, ["eyebrow", "kicker", "label"]),
    title:
      readString(heading, ["title", "heading"]) ??
      readString(record, ["title", "heading"]) ??
      "Birlikte üretelim.",
    description:
      readString(heading, ["description", "subtitle", "intro"]) ??
      readString(record, ["description", "subtitle", "intro"]),
  };
}

function inferHref(value: string, explicitHref?: string): string | undefined {
  if (explicitHref) {
    return explicitHref;
  }

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return `mailto:${value}`;
  }

  if (/^\+?[\d\s().-]{7,}$/.test(value)) {
    return `tel:${value.replace(/[^+\d]/g, "")}`;
  }

  return undefined;
}

function normalizeFields(record: UnknownRecord): NormalizedContactField[] {
  const source = Array.isArray(record.fields)
    ? record.fields
    : Array.isArray(record.channels)
      ? record.channels
      : Array.isArray(record.items)
        ? record.items
        : [];

  return source.flatMap((item) => {
    const field = asRecord(item);
    const label = readString(field, ["label", "title", "name"]);
    const value = readString(field, ["value", "text", "address"]);

    if (!label || !value) {
      return [];
    }

    const explicitHref = readString(field, ["href", "url"]);

    return [
      {
        label,
        value,
        href: inferHref(value, explicitHref),
        description: readString(field, ["description", "detail", "hint"]),
      },
    ];
  });
}

function normalizeAction(record: UnknownRecord): NormalizedAction | undefined {
  const action = asRecord(record.cta ?? record.action);
  const label = readString(action, ["label", "title", "text"]);
  const href = readString(action, ["href", "url"]);

  if (!label || !href) {
    return undefined;
  }

  return { label, href };
}

function isExternalLink(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function ContactSection({
  content = contactContent,
  className,
}: ContactSectionProps) {
  const record = asRecord(content);
  const heading = normalizeHeading(record);
  const fields = normalizeFields(record);
  const action = normalizeAction(record);
  const note = readString(record, ["note", "footnote", "availability"]);
  const sectionClassName = ["wolp-contact", className].filter(Boolean).join(" ");

  return (
    <section
      id="iletisim"
      className={sectionClassName}
      aria-labelledby="wolp-contact-title"
    >
      <div className="wolp-section-shell wolp-contact__inner">
        <header className="wolp-section-heading wolp-contact__heading">
          {heading.eyebrow && (
            <p className="wolp-section-heading__eyebrow">{heading.eyebrow}</p>
          )}
          <h2 id="wolp-contact-title">{heading.title}</h2>
          {heading.description && (
            <p className="wolp-section-heading__description">
              {heading.description}
            </p>
          )}
        </header>

        <div className="wolp-contact__content">
          {fields.length > 0 && (
            <address className="wolp-contact__details">
              <ul aria-label="İletişim kanalları">
                {fields.map((field, index) => (
                  <li key={`${field.label}-${field.value}-${index}`}>
                    <span className="wolp-contact__label">{field.label}</span>
                    {field.href ? (
                      <a
                        href={field.href}
                        target={isExternalLink(field.href) ? "_blank" : undefined}
                        rel={isExternalLink(field.href) ? "noreferrer" : undefined}
                      >
                        <span>{field.value}</span>
                        <Arrow />
                      </a>
                    ) : (
                      <span className="wolp-contact__value">{field.value}</span>
                    )}
                    {field.description && (
                      <small>{field.description}</small>
                    )}
                  </li>
                ))}
              </ul>
            </address>
          )}

          {action && (
            <div className="wolp-contact__cta">
              <a
                className="wolp-button wolp-button--primary"
                href={action.href}
                target={isExternalLink(action.href) ? "_blank" : undefined}
                rel={isExternalLink(action.href) ? "noreferrer" : undefined}
              >
                <span>{action.label}</span>
                <Arrow />
              </a>
              {note && <p>{note}</p>}
            </div>
          )}

          {!action && note && <p className="wolp-contact__note">{note}</p>}
        </div>
      </div>
    </section>
  );
}
