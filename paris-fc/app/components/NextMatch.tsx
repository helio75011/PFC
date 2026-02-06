'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
  date: string;
  time: string;
  stadium: string;
  competition: string;
  isFeatured?: boolean;
}

const upcomingMatches: Match[] = [
  {
    id: 1,
    homeTeam: 'Paris FC',
    awayTeam: 'FC Metz',
    homeTeamLogo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%2300236e"/%3E%3Ctext x="50" y="65" font-size="48" font-weight="bold" text-anchor="middle" fill="white"%3EPFC%3C/text%3E%3C/svg%3E',
    awayTeamLogo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23991b1b"/%3E%3Ctext x="50" y="65" font-size="32" font-weight="bold" text-anchor="middle" fill="white"%3EMETZ%3C/text%3E%3C/svg%3E',
    date: '15 Février 2026',
    time: '20:00',
    stadium: 'Stade Charléty',
    competition: 'Ligue 2',
    isFeatured: true
  },
  {
    id: 2,
    homeTeam: 'AC Ajaccio',
    awayTeam: 'Paris FC',
    homeTeamLogo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23dc2626"/%3E%3Ctext x="50" y="65" font-size="28" font-weight="bold" text-anchor="middle" fill="white"%3EACA%3C/text%3E%3C/svg%3E',
    awayTeamLogo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%2300236e"/%3E%3Ctext x="50" y="65" font-size="48" font-weight="bold" text-anchor="middle" fill="white"%3EPFC%3C/text%3E%3C/svg%3E',
    date: '22 Février 2026',
    time: '19:00',
    stadium: 'Stade François Coty',
    competition: 'Ligue 2'
  },
  {
    id: 3,
    homeTeam: 'Paris FC',
    awayTeam: 'Rodez AF',
    homeTeamLogo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%2300236e"/%3E%3Ctext x="50" y="65" font-size="48" font-weight="bold" text-anchor="middle" fill="white"%3EPFC%3C/text%3E%3C/svg%3E',
    awayTeamLogo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23fbbf24"/%3E%3Ctext x="50" y="65" font-size="26" font-weight="bold" text-anchor="middle" fill="white"%3ERAF%3C/text%3E%3C/svg%3E',
    date: '1 Mars 2026',
    time: '15:00',
    stadium: 'Stade Charléty',
    competition: 'Ligue 2'
  }
];

export default function NextMatch() {
  const sectionRef = useRef<HTMLElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const matchCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation du match principal
      if (featuredRef.current) {
        gsap.fromTo(
          featuredRef.current,
          {
            opacity: 0,
            y: 50
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featuredRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Animation des autres matchs
      matchCardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 30
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featuredMatch = upcomingMatches.find(m => m.isFeatured);
  const otherMatches = upcomingMatches.filter(m => !m.isFeatured);

  return (
    <section id="matchs" ref={sectionRef} className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Titre de la section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Prochains Matchs
          </h2>
          <p className="text-xl text-gray-600">
            Soutenez le Paris FC au stade
          </p>
        </div>

        {/* Match principal */}
        {featuredMatch && (
          <div
            ref={featuredRef}
            className="mb-12 rounded-3xl overflow-hidden shadow-2xl"
            style={{ background: 'linear-gradient(to bottom right, #00236e, #001847)' }}
          >
            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <span className="inline-block bg-white/20 text-white px-6 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
                  {featuredMatch.competition}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-8 items-center">
                {/* Équipe domicile */}
                <div className="text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 bg-white rounded-full p-4 shadow-lg">
                    <img
                      src={featuredMatch.homeTeamLogo}
                      alt={featuredMatch.homeTeam}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-white text-xl md:text-2xl font-bold">
                    {featuredMatch.homeTeam}
                  </h3>
                </div>

                {/* VS et infos */}
                <div className="text-center">
                  <div className="text-white/80 text-lg md:text-xl mb-2">
                    {featuredMatch.date}
                  </div>
                  <div className="text-white text-4xl md:text-6xl font-black mb-2">
                    VS
                  </div>
                  <div className="text-white text-2xl md:text-3xl font-bold mb-4">
                    {featuredMatch.time}
                  </div>
                  <div className="text-white/90 text-sm md:text-base">
                    📍 {featuredMatch.stadium}
                  </div>
                </div>

                {/* Équipe extérieur */}
                <div className="text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 bg-white rounded-full p-4 shadow-lg">
                    <img
                      src={featuredMatch.awayTeamLogo}
                      alt={featuredMatch.awayTeam}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-white text-xl md:text-2xl font-bold">
                    {featuredMatch.awayTeam}
                  </h3>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button className="bg-white px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg" style={{ color: '#00236e' }}>
                  Acheter des billets
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Autres matchs */}
        <div className="grid md:grid-cols-2 gap-6">
          {otherMatches.map((match, index) => (
            <div
              key={match.id}
              ref={el => {matchCardsRef.current[index] = el}}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-semibold px-4 py-1 rounded-full" style={{ color: '#00236e', backgroundColor: '#e6eaf3' }}>
                    {match.competition}
                  </span>
                  <span className="text-sm text-gray-500">{match.date}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  {/* Équipe domicile */}
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="w-16 h-16 bg-gray-50 rounded-full p-2 flex-shrink-0">
                      <img
                        src={match.homeTeamLogo}
                        alt={match.homeTeam}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-semibold text-gray-900 text-lg">
                      {match.homeTeam}
                    </span>
                  </div>

                  {/* VS */}
                  <div className="px-4 text-gray-400 font-bold text-xl">VS</div>

                  {/* Équipe extérieur */}
                  <div className="flex items-center space-x-3 flex-1 justify-end">
                    <span className="font-semibold text-gray-900 text-lg">
                      {match.awayTeam}
                    </span>
                    <div className="w-16 h-16 bg-gray-50 rounded-full p-2 flex-shrink-0">
                      <img
                        src={match.awayTeamLogo}
                        alt={match.awayTeam}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-600">
                    ⏰ {match.time} • 📍 {match.stadium}
                  </div>
                  <button className="font-semibold transition-colors" style={{ color: '#00236e' }}>
                    Billets →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
