'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  gradient: string;
  badge?: {
    text: string;
    bgColor: string;
  };
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'CANNABIS FLOWERS',
    subtitle: 'HAPPY CORNER',
    description: 'Premium quality cannabis flowers',
    gradient: 'linear-gradient(to right, #78318F, #A64798)',
    badge: {
      text: 'BUY 3 + 1 FREE',
      bgColor: '#8E3B96',
    },
  },
  {
    id: 2,
    title: 'EDIBLES',
    subtitle: '420 SWEED',
    description: 'Our "sweeds" are for those looking to enhance their mood and find a peaceful vibe.',
    gradient: 'linear-gradient(to right, #F06841, #FBB015)',
  },
  {
    id: 3,
    title: 'THHC VAPE PEN',
    description: 'Premium vape pens for a smooth experience',
    gradient: 'linear-gradient(to right, #047473, #00A86A)',
    badge: {
      text: 'BUY 2 GET EXTRA 1 FREE',
      bgColor: '#008F70',
    },
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Auto-rotate every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-black">
      {/* Slides */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className="w-full h-full flex items-center justify-center"
              style={{ background: slide.gradient }}
            >
              <div className="text-center px-4 max-w-4xl">
                {slide.subtitle && (
                  <p className="text-white text-lg font-medium mb-2 font-poppins uppercase tracking-wide">
                    {slide.subtitle}
                  </p>
                )}
                <h1 className="text-white text-5xl md:text-7xl font-extrabold mb-4 font-poppins uppercase tracking-tight">
                  {slide.title}
                </h1>
                {slide.description && (
                  <p className="text-white text-lg md:text-xl font-light mb-6 font-poppins max-w-2xl mx-auto">
                    {slide.description}
                  </p>
                )}
                {slide.badge && (
                  <div 
                    className="inline-block rounded-full px-8 py-4 transform rotate-12"
                    style={{ backgroundColor: slide.badge.bgColor }}
                  >
                    <p className="text-white text-xl font-bold uppercase font-poppins whitespace-nowrap">
                      {slide.badge.text}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
        aria-label="Next slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

