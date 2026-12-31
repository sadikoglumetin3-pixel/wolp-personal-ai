import { useEffect, useMemo, useState } from 'react';
import type { SectionId } from '../types';

const sectionIds: SectionId[] = ['home', 'products', 'about', 'contact'];

export function useSectionTracker(): {
  activeSection: SectionId;
} {
  const initialSection = useMemo<SectionId>(() => 'home', []);
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id && sectionIds.includes(visible.target.id as SectionId)) {
          setActiveSection(visible.target.id as SectionId);
        }
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65, 0.8],
        rootMargin: '-10% 0px -35% 0px'
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return { activeSection };
}
