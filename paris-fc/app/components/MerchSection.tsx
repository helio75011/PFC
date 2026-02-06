'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Maillot Domicile 2025/26",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800",
    category: "Maillots",
    badge: "Nouveau"
  },
  {
    id: 2,
    name: "Maillot Extérieur 2025/26",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800",
    category: "Maillots",
    badge: "Nouveau"
  },
  {
    id: 3,
    name: "Écharpe Paris FC",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1608613304810-2d4dd52511a2?q=80&w=800",
    category: "Accessoires"
  },
  {
    id: 4,
    name: "Casquette Officielle",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800",
    category: "Accessoires"
  },
  {
    id: 5,
    name: "Survêtement d'entraînement",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800",
    category: "Vêtements"
  },
  {
    id: 6,
    name: "Ballon Officiel",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1614632537197-38a17061b2d4?q=80&w=800",
    category: "Accessoires",
    badge: "Populaire"
  },
  {
    id: 7,
    name: "Sac à dos Paris FC",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800",
    category: "Accessoires"
  },
  {
    id: 8,
    name: "Sweat à capuche",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800",
    category: "Vêtements"
  }
];

export default function MerchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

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

      // Animation du slider
      if (sliderRef.current) {
        const cards = sliderRef.current.querySelectorAll('.product-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sliderRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    container.addEventListener('scroll', checkScroll);
    checkScroll();

    return () => container.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 400;
    const targetScroll = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);

    gsap.to(container, {
      scrollLeft: targetScroll,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  return (
    <section id="boutique" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Titre */}
        <div ref={titleRef} className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Boutique Officielle
            </h2>
            <p className="text-xl text-gray-600">
              Affichez vos couleurs avec fierté
            </p>
          </div>
          <a
            href="/boutique"
            className="hidden md:block font-semibold hover:underline transition-all"
            style={{ color: '#00236e' }}
          >
            Voir tous les produits →
          </a>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Navigation gauche */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ color: '#00236e' }}
              aria-label="Défiler vers la gauche"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Conteneur scrollable */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide"
            style={{
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            <div
              ref={sliderRef}
              className="flex gap-6 pb-4"
              style={{ width: 'max-content' }}
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className="product-card flex-shrink-0 w-[280px] md:w-[320px]"
                >
                  <div className="group cursor-pointer h-full">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                      {/* Image */}
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        {product.badge && (
                          <div className="absolute top-4 left-4">
                            <span
                              className="px-3 py-1 rounded-full text-xs font-bold text-white"
                              style={{
                                backgroundColor: product.badge === 'Nouveau' ? '#00236e' : '#f59e0b'
                              }}
                            >
                              {product.badge}
                            </span>
                          </div>
                        )}
                        <button
                          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Ajouter aux favoris"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                      </div>

                      {/* Contenu */}
                      <div className="p-5 flex flex-col flex-1">
                        <div className="text-sm font-semibold mb-2" style={{ color: '#00236e' }}>
                          {product.category}
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#00236e] transition-colors">
                          {product.name}
                        </h3>

                        <div className="mt-auto">
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-gray-900">
                              {product.price.toFixed(2)} €
                            </span>
                            <button
                              className="px-6 py-3 rounded-full text-white font-semibold transition-all hover:scale-105 shadow-md"
                              style={{ backgroundColor: '#00236e' }}
                            >
                              Ajouter
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation droite */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ color: '#00236e' }}
              aria-label="Défiler vers la droite"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* CTA et lien mobile */}
        <div className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-center">
          <a
            href="/boutique"
            className="px-10 py-4 rounded-full text-white font-bold text-lg transition-all hover:scale-105 shadow-lg"
            style={{ backgroundColor: '#00236e' }}
          >
            Découvrir toute la boutique
          </a>
          <a
            href="/abonnement"
            className="px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 border-2"
            style={{ color: '#00236e', borderColor: '#00236e' }}
          >
            Avantages abonnés
          </a>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
