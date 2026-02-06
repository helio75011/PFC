'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "Paris FC remporte une victoire cruciale",
    excerpt: "Le Paris FC s'impose 2-1 face à Grenoble dans un match intense au Stade Charléty. Une victoire qui permet au club de consolider sa position au classement.",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2400",
    category: "Match",
    date: "3 Février 2026",
    readTime: "3 min"
  },
  {
    id: 2,
    title: "Nouveau record d'affluence cette saison",
    excerpt: "Plus de 15 000 supporters ont assisté au dernier match du Paris FC, établissant un nouveau record d'affluence pour la saison en cours.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2400",
    category: "Supporters",
    date: "1 Février 2026",
    readTime: "2 min"
  },
  {
    id: 3,
    title: "Interview exclusive : Le capitaine se confie",
    excerpt: "Dans une interview exclusive, le capitaine du Paris FC revient sur les ambitions du club et les objectifs de fin de saison.",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2400",
    category: "Interview",
    date: "30 Janvier 2026",
    readTime: "5 min"
  },
  {
    id: 4,
    title: "L'académie du Paris FC en plein essor",
    excerpt: "Le centre de formation du club continue de produire de jeunes talents prometteurs qui commencent à intégrer l'équipe première.",
    image: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?q=80&w=2400",
    category: "Formation",
    date: "28 Janvier 2026",
    readTime: "4 min"
  },
  {
    id: 5,
    title: "Nouvelle campagne d'abonnements lancée",
    excerpt: "Le Paris FC lance sa nouvelle campagne d'abonnements avec des offres exclusives pour les supporters fidèles du club.",
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?q=80&w=2400",
    category: "Club",
    date: "25 Janvier 2026",
    readTime: "3 min"
  }
];

export default function Actualite() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const itemsPerView = 3;
  const maxIndex = Math.max(0, newsArticles.length - itemsPerView);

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

      // Animation des cartes au chargement
      cardsRef.current.forEach((card, index) => {
        if (card && index < itemsPerView) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sliderRef.current,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Animation du slider lors du changement d'index
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        x: `-${currentIndex * (100 / itemsPerView)}%`,
        duration: 0.8,
        ease: 'power3.out'
      });
    }
  }, [currentIndex]);

  const goToNext = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const goToPrev = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <section id="actualites" ref={sectionRef} className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Titre */}
        <div ref={titleRef} className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Actualités
            </h2>
            <p className="text-xl text-gray-600">
              Les dernières nouvelles du Paris FC
            </p>
          </div>
          <a
            href="/actualites"
            className="hidden md:block font-semibold hover:underline transition-all"
            style={{ color: '#00236e' }}
          >
            Voir toutes les actualités →
          </a>
        </div>

        {/* Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              ref={sliderRef}
              className="flex gap-6"
              style={{ width: `${(newsArticles.length / itemsPerView) * 100}%` }}
            >
              {newsArticles.map((article, index) => (
                <div
                  key={article.id}
                  ref={el => {cardsRef.current[index] = el}}
                  className="flex-shrink-0"
                  style={{ width: `${100 / newsArticles.length}%` }}
                >
                  <div className="group cursor-pointer h-full">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4">
                          <span
                            className="px-4 py-2 rounded-full text-sm font-semibold text-white backdrop-blur-sm"
                            style={{ backgroundColor: 'rgba(0, 35, 110, 0.9)' }}
                          >
                            {article.category}
                          </span>
                        </div>
                      </div>

                      {/* Contenu */}
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                          <span>{article.date}</span>
                          <span>•</span>
                          <span>{article.readTime} de lecture</span>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00236e] transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-gray-600 mb-4 flex-1 line-clamp-3">
                          {article.excerpt}
                        </p>

                        <button
                          className="font-semibold hover:underline self-start transition-all"
                          style={{ color: '#00236e' }}
                        >
                          Lire la suite →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {currentIndex > 0 && (
            <button
              onClick={goToPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ color: '#00236e' }}
              aria-label="Article précédent"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {currentIndex < maxIndex && (
            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ color: '#00236e' }}
              aria-label="Article suivant"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* Dots de navigation */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? 'w-8' : 'w-2'
              }`}
              style={{
                backgroundColor: index === currentIndex ? '#00236e' : '#d1d5db'
              }}
              aria-label={`Aller à la page ${index + 1}`}
            />
          ))}
        </div>

        {/* Lien mobile */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="/actualites"
            className="font-semibold hover:underline transition-all"
            style={{ color: '#00236e' }}
          >
            Voir toutes les actualités →
          </a>
        </div>
      </div>
    </section>
  );
}
