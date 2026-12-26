import type { NavigationItem } from "../types";

export interface DesktopNavProps {
  items: readonly NavigationItem[];
  className?: string;
}

export function DesktopNav({ items, className }: DesktopNavProps) {
  const navigationClassName = ["wolp-desktop-nav", className]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navigationClassName} aria-label="Ana menü">
      <ul className="wolp-desktop-nav__list">
        {items.map((item) => (
          <li key={item.href} className="wolp-desktop-nav__item">
            <a className="wolp-desktop-nav__link" href={item.href}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
