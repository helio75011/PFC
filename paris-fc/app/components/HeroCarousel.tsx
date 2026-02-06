'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

const slides = [
  {
    id: 1,
    title: "BIENVENUE AU PARIS FC",
    subtitle: "Le club de football de la capitale",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2400",
    cta: "Découvrir le club"
  },
  {
    id: 2,
    title: "PROCHAINS MATCHS",
    subtitle: "Soutenez votre équipe au stade",
    image: "/images/Banner/actu.png",
    cta: "Voir le calendrier"
  },
  {
    id: 3,
    title: "REJOIGNEZ-NOUS",
    subtitle: "Devenez membre du Paris FC",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2400",
    cta: "S'abonner"
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Animation de transition entre les slides
    slideRefs.current.forEach((slide, index) => {
      if (slide) {
        if (index === currentSlide) {
          gsap.to(slide, {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power2.out'
          });
        } else {
          gsap.to(slide, {
            opacity: 0,
            scale: 1.1,
            duration: 1,
            ease: 'power2.out'
          });
        }
      }
    });

    // Animation du contenu
    const currentContent = contentRefs.current[currentSlide];
    if (currentContent) {
      const children = currentContent.children;
      gsap.fromTo(
        children,
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.3
        }
      );
    }

    // Animation de la barre de progression
    if (progressRef.current) {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 5, ease: 'none' }
      );
    }
  }, [currentSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div id="accueil" className="relative w-full h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          ref={(el) => {slideRefs.current[index] = el}}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: index === currentSlide ? 1 : 0 }}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div
            ref={(el) => {contentRefs.current[currentSlide] = el}}
            className="text-white"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-3xl mb-12 font-light">
              {slides[currentSlide].subtitle}
            </p>
            <button className="text-white px-12 py-5 rounded-full text-lg font-semibold transition-all hover:scale-105" style={{ backgroundColor: '#00236e' }}>
              {slides[currentSlide].cta}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-12 left-0 right-0 z-20 flex justify-center space-x-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="relative group"
            aria-label={`Aller à la slide ${index + 1}`}
          >
            <div
              className={`h-1 transition-all duration-300 ${
                index === currentSlide ? 'w-16 bg-white' : 'w-8 bg-white/50'
              }`}
            >
              {index === currentSlide && (
                <div
                  ref={progressRef}
                  className="h-full origin-left"
                  style={{ backgroundColor: '#00236e' }}
                />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all flex items-center justify-center text-white"
        aria-label="Slide précédente"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => goToSlide((currentSlide + 1) % slides.length)}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all flex items-center justify-center text-white"
        aria-label="Slide suivante"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
