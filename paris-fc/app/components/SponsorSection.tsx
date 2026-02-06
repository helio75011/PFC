'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Sponsor {
  id: number;
  name: string;
  logo: string;
  tier: 'principal' | 'premium' | 'officiel';
}

const sponsors: Sponsor[] = [
  {
    id: 1,
    name: 'Sponsor Principal',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80"%3E%3Crect fill="%2300236e" width="200" height="80"/%3E%3Ctext x="100" y="45" font-size="24" font-weight="bold" text-anchor="middle" fill="white"%3ESPONSOR%3C/text%3E%3C/svg%3E',
    tier: 'principal'
  },
  {
    id: 2,
    name: 'Partenaire Premium 1',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80"%3E%3Crect fill="%23374151" width="200" height="80"/%3E%3Ctext x="100" y="45" font-size="20" font-weight="bold" text-anchor="middle" fill="white"%3EPREMIUM%3C/text%3E%3C/svg%3E',
    tier: 'premium'
  },
  {
    id: 3,
    name: 'Partenaire Premium 2',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80"%3E%3Crect fill="%23374151" width="200" height="80"/%3E%3Ctext x="100" y="45" font-size="20" font-weight="bold" text-anchor="middle" fill="white"%3EPREMIUM%3C/text%3E%3C/svg%3E',
    tier: 'premium'
  },
  {
    id: 4,
    name: 'Partenaire Premium 3',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80"%3E%3Crect fill="%23374151" width="200" height="80"/%3E%3Ctext x="100" y="45" font-size="20" font-weight="bold" text-anchor="middle" fill="white"%3EPREMIUM%3C/text%3E%3C/svg%3E',
    tier: 'premium'
  },
  {
    id: 5,
    name: 'Partenaire Officiel 1',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"%3E%3Crect fill="%239ca3af" width="160" height="60"/%3E%3Ctext x="80" y="35" font-size="16" font-weight="bold" text-anchor="middle" fill="white"%3EOFFICIEL%3C/text%3E%3C/svg%3E',
    tier: 'officiel'
  },
  {
    id: 6,
    name: 'Partenaire Officiel 2',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"%3E%3Crect fill="%239ca3af" width="160" height="60"/%3E%3Ctext x="80" y="35" font-size="16" font-weight="bold" text-anchor="middle" fill="white"%3EOFFICIEL%3C/text%3E%3C/svg%3E',
    tier: 'officiel'
  },
  {
    id: 7,
    name: 'Partenaire Officiel 3',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"%3E%3Crect fill="%239ca3af" width="160" height="60"/%3E%3Ctext x="80" y="35" font-size="16" font-weight="bold" text-anchor="middle" fill="white"%3EOFFICIEL%3C/text%3E%3C/svg%3E',
    tier: 'officiel'
  },
  {
    id: 8,
    name: 'Partenaire Officiel 4',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"%3E%3Crect fill="%239ca3af" width="160" height="60"/%3E%3Ctext x="80" y="35" font-size="16" font-weight="bold" text-anchor="middle" fill="white"%3EOFFICIEL%3C/text%3E%3C/svg%3E',
    tier: 'officiel'
  },
  {
    id: 9,
    name: 'Partenaire Officiel 5',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"%3E%3Crect fill="%239ca3af" width="160" height="60"/%3E%3Ctext x="80" y="35" font-size="16" font-weight="bold" text-anchor="middle" fill="white"%3EOFFICIEL%3C/text%3E%3C/svg%3E',
    tier: 'officiel'
  },
  {
    id: 10,
    name: 'Partenaire Officiel 6',
    logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"%3E%3Crect fill="%239ca3af" width="160" height="60"/%3E%3Ctext x="80" y="35" font-size="16" font-weight="bold" text-anchor="middle" fill="white"%3EOFFICIEL%3C/text%3E%3C/svg%3E',
    tier: 'officiel'
  }
];

export default function SponsorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const principalRef = useRef<HTMLDivElement>(null);
  const premiumRef = useRef<HTMLDivElement>(null);
  const officielRef = useRef<HTMLDivElement>(null);

  const principalSponsor = sponsors.filter(s => s.tier === 'principal');
  const premiumSponsors = sponsors.filter(s => s.tier === 'premium');
  const officielSponsors = sponsors.filter(s => s.tier === 'officiel');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation du titre
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Animation sponsor principal
      if (principalRef.current) {
        gsap.fromTo(
          principalRef.current,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: principalRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Animation sponsors premium
      if (premiumRef.current) {
        const cards = premiumRef.current.querySelectorAll('.sponsor-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: premiumRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Animation sponsors officiels
      if (officielRef.current) {
        const cards = officielRef.current.querySelectorAll('.sponsor-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: officielRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="partenaires" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Titre */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Partenaires
          </h2>
          <p className="text-xl text-gray-600">
            Ils soutiennent le Paris FC
          </p>
        </div>

        {/* Sponsor Principal */}
        {principalSponsor.length > 0 && (
          <div className="mb-16">
            <h3 className="text-center text-sm font-semibold uppercase tracking-wider mb-8" style={{ color: '#00236e' }}>
              Partenaire Principal
            </h3>
            <div ref={principalRef} className="flex justify-center">
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-gray-50 to-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-[#00236e]">
                  <img
                    src={principalSponsor[0].logo}
                    alt={principalSponsor[0].name}
                    className="w-full max-w-md h-auto object-contain transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sponsors Premium */}
        {premiumSponsors.length > 0 && (
          <div className="mb-16">
            <h3 className="text-center text-sm font-semibold uppercase tracking-wider mb-8" style={{ color: '#00236e' }}>
              Partenaires Premium
            </h3>
            <div ref={premiumRef} className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {premiumSponsors.map((sponsor) => (
                <div
                  key={sponsor.id}
                  className="sponsor-card group cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-200 hover:border-[#00236e] h-full flex items-center justify-center">
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sponsors Officiels */}
        {officielSponsors.length > 0 && (
          <div>
            <h3 className="text-center text-sm font-semibold uppercase tracking-wider mb-8" style={{ color: '#00236e' }}>
              Partenaires Officiels
            </h3>
            <div ref={officielRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {officielSponsors.map((sponsor) => (
                <div
                  key={sponsor.id}
                  className="sponsor-card group cursor-pointer"
                >
                  <div className="bg-gray-50 p-6 rounded-xl hover:bg-white transition-all duration-300 border border-gray-200 hover:border-[#00236e] hover:shadow-lg h-full flex items-center justify-center">
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="w-full h-auto object-contain opacity-70 group-hover:opacity-100 transform group-hover:scale-105 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Partenariat */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Devenez partenaire du Paris FC
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl">
              Rejoignez nos partenaires et bénéficiez d'une visibilité unique auprès de milliers de supporters passionnés
            </p>
            <a
              href="/partenariat"
              className="inline-block px-10 py-4 rounded-full text-white font-bold text-lg transition-all hover:scale-105 shadow-lg"
              style={{ backgroundColor: '#00236e' }}
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
