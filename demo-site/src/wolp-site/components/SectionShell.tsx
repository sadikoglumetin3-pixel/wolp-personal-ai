import type { ReactNode } from "react";
import type { SectionId } from "../types";

export interface SectionShellProps {
  id: SectionId;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  contentClassName,
}: SectionShellProps) {
  const headingId = `${id}-baslik`;
  const descriptionId = description ? `${id}-aciklama` : undefined;
  const sectionClassName = ["wolp-section", className].filter(Boolean).join(" ");
  const contentClasses = ["wolp-section__content", contentClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={id}
      className={sectionClassName}
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
    >
      <div className="wolp-container">
        <header className="wolp-section__heading">
          {eyebrow ? <p className="wolp-eyebrow">{eyebrow}</p> : null}
          <h2 id={headingId} className="wolp-section__title">
            {title}
          </h2>
          {description ? (
            <p id={descriptionId} className="wolp-section__description">
              {description}
            </p>
          ) : null}
        </header>

        <div className={contentClasses}>{children}</div>
      </div>
    </section>
  );
}
