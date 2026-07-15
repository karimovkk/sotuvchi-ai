import { useState, useEffect } from 'react';

export function useScrollSpy(ids: string[], offset: number = 120): string {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      // Find the section that currently matches the scroll position
      let currentActive = '';
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const elementTop = top + window.scrollY;
          const elementBottom = bottom + window.scrollY;

          if (scrollPosition >= elementTop && scrollPosition <= elementBottom) {
            currentActive = id;
            break;
          }
        }
      }

      // Fallback: if at very top, highlight nothing or first section
      if (window.scrollY < 50) {
        currentActive = '';
      }

      setActiveId(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    // Run once initially
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [ids, offset]);

  return activeId;
}
