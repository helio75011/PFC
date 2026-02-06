'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import PillNav from './PillNav';

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isDarkSection, setIsDarkSection] = useState(true);

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      const sections = ['accueil', 'matchs', 'actualites', 'boutique', 'partenaires'];
      const scrollPosition = window.scrollY + 100;

      let currentSection = 'accueil';
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = sectionId;
            break;
          }
        }
      }

      // Seule la section accueil est sombre
      setIsDarkSection(currentSection === 'accueil');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  const navItems = isHomePage
    ? [
        { label: 'Accueil', href: '#accueil' },
        { label: 'Matchs', href: '#matchs' },
        { label: 'Actualités', href: '#actualites' },
        { label: 'Boutique', href: '#boutique' },
        { label: 'Partenaires', href: '#partenaires' }
      ]
    : [
        { label: 'Accueil', href: '/' },
        { label: 'Équipe', href: '/equipe' },
        { label: 'Matchs', href: '/matchs' },
        { label: 'Actualités', href: '/actualites' },
        { label: 'Billetterie', href: '/billetterie' }
      ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4">
      <PillNav
        logo="https://labs.google.com/pomelli_downloads/accounts/aH37EYcZ2CPboxLoItI_JW/resources/bRLWfcQgfa71jyJ7SQp_rf?authuser=0"
        logoAlt="Paris FC"
        items={navItems}
        activeHref={pathname}
        className="custom-nav"
        ease="power2.easeOut"
        baseColor={isDarkSection ? '#ffffff00' : '#00236e'}
        pillColor={isDarkSection ? '#00236e00' : '#00236ec8'}
        pillTextColor={isDarkSection ? '#ffffff' : '#fff'}
        hoveredPillTextColor={isDarkSection ? '#000000' : '#ffffff'}
        hoverPillColor={isDarkSection ? '#ffffff' : '#00236e'}
        initialLoadAnimation={true}
      />
    </div>
  );
}
