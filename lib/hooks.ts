import { useEffect, useState } from 'react';
import { NavItemHref } from '../types';

export const useActiveSection = (): NavItemHref | null => {
  const [activeSection, setActiveSection] = useState<NavItemHref | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      
      if (sections.length === 0) return;

      // Find which section is most visible
      let mostVisibleSection: Element | null = null;
      let maxVisibleHeight = 0;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Calculate how much of the section is visible
        let visibleHeight = 0;
        
        if (rect.top <= 0 && rect.bottom >= 0) {
          // Section is partially visible at top
          visibleHeight = rect.bottom;
        } else if (rect.top >= 0 && rect.top <= viewportHeight) {
          // Section is partially or fully visible
          visibleHeight = Math.min(rect.height, viewportHeight - rect.top);
        }

        // Track the section with most visible height
        if (visibleHeight > maxVisibleHeight) {
          maxVisibleHeight = visibleHeight;
          mostVisibleSection = section;
        }
      });

      if (mostVisibleSection) {
        const id = mostVisibleSection.getAttribute('id');
        if (id) {
          setActiveSection(`#${id}` as NavItemHref);
        }
      }
    };

    // Call on mount
    handleScroll();

    // Listen to scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return activeSection;
};
