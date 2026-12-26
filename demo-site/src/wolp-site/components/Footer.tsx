import type { FooterContent, FooterLink } from "../types";

export interface FooterProps {
  content: FooterContent;
  className?: string;
}

type UnknownRecord = Readonly<Record<string, unknown>>;

interface NormalizedFooterLink {
  label: string;
  href: string;
  external: boolean;
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function readText(record: UnknownRecord, keys: readonly string[]): string | undefined {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function normalizeLink(link: FooterLink, index: number): NormalizedFooterLink | null {
  if (!isRecord(link)) {
    return null;
  }

  const label = readText(link, ["label", "title", "name"]);
  const href = readText(link, ["href", "url"]);

  if (!label || !href) {
    return null;
  }

  const explicitExternal = link.external;
  const external =
    typeof explicitExternal === "boolean"
      ? explicitExternal
      : /^(https?:)?\/\//i.test(href);

  return {
    label,
    href,
    external,
  };
}

function normalizeLinks(value: unknown): readonly NormalizedFooterLink[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((link, index) => {
    const normalized = normalizeLink(link as FooterLink, index);
    return normalized ? [normalized] : [];
  });
}

export function Footer({ content, className }: FooterProps) {
  const footer = content as unknown as UnknownRecord;
  const brand = readText(footer, ["brand", "brandName", "title"]) ?? "Wolp Group";
  const description = readText(footer, ["description", "tagline", "summary"]);
  const copyright = readText(footer, ["copyright", "legalText", "legal"]);
  const links = normalizeLinks(footer.links);
  const classes = ["wolp-footer", className].filter(Boolean).join(" ");

  return (
    <footer className={classes} aria-label="Sayfa alt bilgisi">
      <div className="wolp-footer__inner">
        <div className="wolp-footer__primary">
          <a className="wolp-footer__brand" href="#top" aria-label={`${brand} ana sayfası`}>
            <span className="wolp-footer__brand-mark" aria-hidden="true">
              W
            </span>
            <span>{brand}</span>
          </a>

          {description ? <p className="wolp-footer__description">{description}</p> : null}
        </div>

        {links.length > 0 ? (
          <nav className="wolp-footer__navigation" aria-label="Alt bilgi bağlantıları">
            <ul className="wolp-footer__links">
              {links.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <a
                    className="wolp-footer__link"
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer noopener" : undefined}
                  >
                    <span>{link.label}</span>
                    {link.external ? <span aria-hidden="true">↗</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="wolp-footer__meta">
          {copyright ? <small>{copyright}</small> : <small>© Wolp Group</small>}

          <a className="wolp-footer__back-to-top" href="#top">
            <span>Başa dön</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
