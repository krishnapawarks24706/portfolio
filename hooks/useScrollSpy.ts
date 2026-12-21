import { useState, useEffect, useMemo } from 'react';

/**
 * A custom hook that observes DOM elements and returns the ID of the one currently in the viewport.
 * @param ids - An array of element IDs to spy on.
 * @param options - Intersection Observer options.
 * @returns The ID of the active element.
 */
export const useScrollSpy = (
  ids: string[],
  options?: {
    root?: Element | null;
    rootMargin?: string;
    threshold?: number;
  }
): string => {
  const [activeId, setActiveId] = useState<string>('');

  const observer = useMemo(() => {
    if (typeof window !== 'undefined') {
      return new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
              // No need to check others once one is found intersecting with this rootMargin
              break; 
            }
          }
        },
        {
          root: options?.root,
          // Triggers when the element is in the middle 50% of the viewport
          rootMargin: options?.rootMargin || '-25% 0px -75% 0px',
          threshold: options?.threshold || 0,
        }
      );
    }
    return null;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Observer is created only once

  useEffect(() => {
    if (!observer) return;

    // Disconnect previous observers
    observer.disconnect();

    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [ids, observer]);

  return activeId;
};
