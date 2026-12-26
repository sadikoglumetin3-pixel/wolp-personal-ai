import { useEffect, useId, useRef, useState } from "react";
import type { NavigationItem } from "../types";

export interface MobileNavProps {
  items: readonly NavigationItem[];
  className?: string;
}

export function MobileNav({ items, className }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const navigationId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wrapperClassName = [
    "wolp-mobile-nav",
    open ? "wolp-mobile-nav--open" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      setOpen(false);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 800px)");

    function closeAtDesktopWidth(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    desktopQuery.addEventListener("change", closeAtDesktopWidth);
    return () => desktopQuery.removeEventListener("change", closeAtDesktopWidth);
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className={wrapperClassName}>
      <button
        ref={triggerRef}
        className="wolp-mobile-nav__trigger"
        type="button"
        aria-expanded={open}
        aria-controls={navigationId}
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="wolp-mobile-nav__icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      {open ? (
        <button
          className="wolp-mobile-nav__backdrop"
          type="button"
          aria-label="Menüyü kapat"
          onClick={() => {
            closeMenu();
            triggerRef.current?.focus();
          }}
        />
      ) : null}

      <nav
        id={navigationId}
        className="wolp-mobile-nav__panel"
        aria-label="Mobil ana menü"
        hidden={!open}
      >
        <ul className="wolp-mobile-nav__list">
          {items.map((item, index) => (
            <li key={item.href} className="wolp-mobile-nav__item">
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                className="wolp-mobile-nav__link"
                href={item.href}
                onClick={closeMenu}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↘</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
