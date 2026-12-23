import { useEffect, useState } from 'react';
import { sections } from './sections';

/** Index of the section crossing the middle of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(sections.findIndex(({ id }) => id === entry.target.id));
          }
        }
      },
      // Shrink the observed area to a line across the middle of the screen.
      { rootMargin: '-50% 0px -50% 0px' },
    );

    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
