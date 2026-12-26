import { aboutContent } from "../content";
import type { AboutContent } from "../types";

export interface AboutSectionProps {
  content?: AboutContent;
  className?: string;
}

type UnknownRecord = Readonly<Record<string, unknown>>;

interface NormalizedHeading {
  eyebrow?: string;
  title: string;
  description?: string;
}

interface NormalizedValue {
  title: string;
  description?: string;
  label?: string;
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

function readStringList(value: unknown): string[] {
  if (typeof value === "string" && value.trim().length > 0) {
    return [value.trim()];
  }

  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
}

function normalizeHeading(record: UnknownRecord): NormalizedHeading {
  const heading = asRecord(record.heading);

  return {
    eyebrow: readString(heading, ["eyebrow", "kicker", "label"]),
    title:
      readString(heading, ["title", "heading"]) ??
      readString(record, ["title", "heading"]) ??
      "Wolp Group",
    description:
      readString(heading, ["description", "subtitle", "intro"]) ??
      readString(record, ["description", "subtitle", "intro"]),
  };
}

function normalizeValues(record: UnknownRecord): NormalizedValue[] {
  const source = Array.isArray(record.values)
    ? record.values
    : Array.isArray(record.principles)
      ? record.principles
      : [];

  return source.flatMap((item, index) => {
    const value = asRecord(item);
    const title = readString(value, ["title", "name", "label"]);

    if (!title) {
      return [];
    }

    return [
      {
        title,
        description: readString(value, ["description", "text", "body"]),
        label: readString(value, ["eyebrow", "number", "index"]) ??
          String(index + 1).padStart(2, "0"),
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

export function AboutSection({
  content = aboutContent,
  className,
}: AboutSectionProps) {
  const record = asRecord(content);
  const heading = normalizeHeading(record);
  const story = readStringList(
    record.story ?? record.paragraphs ?? record.narrative ?? record.body,
  );
  const values = normalizeValues(record);
  const action = normalizeAction(record);
  const sectionClassName = ["wolp-about", className].filter(Boolean).join(" ");

  return (
    <section
      id="hakkimizda"
      className={sectionClassName}
      aria-labelledby="wolp-about-title"
    >
      <div className="wolp-section-shell wolp-about__inner">
        <header className="wolp-section-heading wolp-about__heading">
          {heading.eyebrow && (
            <p className="wolp-section-heading__eyebrow">{heading.eyebrow}</p>
          )}
          <h2 id="wolp-about-title">{heading.title}</h2>
          {heading.description && (
            <p className="wolp-section-heading__description">
              {heading.description}
            </p>
          )}
        </header>

        {(story.length > 0 || action) && (
          <div className="wolp-about__story">
            <div className="wolp-about__copy">
              {story.map((paragraph, index) => (
                <p key={`${index}-${paragraph}`}>{paragraph}</p>
              ))}
            </div>

            {action && (
              <a
                className="wolp-button wolp-button--text wolp-about__action"
                href={action.href}
                target={isExternalLink(action.href) ? "_blank" : undefined}
                rel={isExternalLink(action.href) ? "noreferrer" : undefined}
              >
                <span>{action.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}

        {values.length > 0 && (
          <ul className="wolp-about__values" aria-label="Wolp Group değerleri">
            {values.map((value, index) => (
              <li className="wolp-about__value" key={`${value.title}-${index}`}>
                {value.label && (
                  <span className="wolp-about__value-index" aria-hidden="true">
                    {value.label}
                  </span>
                )}
                <h3>{value.title}</h3>
                {value.description && <p>{value.description}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
