import React, { useState } from 'react';
import { testimonialsData } from '../data/testimonialsData';
import { Star, Quote, ChevronLeft, ChevronRight, Award, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const activeTestimonial = testimonialsData[currentIndex];

  return (
    <section id="depoimentos" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/20 text-brand-dark text-xs font-extrabold uppercase tracking-wider mb-4 border border-brand-green/30">
            <Quote className="w-4 h-4 text-brand-dark" />
            <span>Histórias Reais de Superação</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black tracking-tight mb-4">
            A Voz de Quem Já Conquistou
          </h2>

          <p className="text-base sm:text-lg text-gray-600">
            Da quebra do sedentarismo ao pódio pessoal. Veja o impacto da FAM RUN na vida de nossos atletas.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div className="bg-brand-surface rounded-3xl border border-gray-200/80 p-6 sm:p-12 shadow-sport-card max-w-4xl mx-auto relative">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Athlete Avatar & Medal */}
            <div className="md:col-span-5 flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.name}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl object-cover border-4 border-white shadow-xl"
                />
                <div className="absolute -bottom-2 -right-2 bg-brand-green text-black p-1.5 rounded-xl shadow-md">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              <h4 className="font-extrabold text-lg text-black">{activeTestimonial.name}</h4>
              <div className="text-xs font-bold text-brand-dark bg-brand-green/20 px-3 py-1 rounded-full mt-1 mb-1">
                {activeTestimonial.category}
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {activeTestimonial.role} • {activeTestimonial.location}
              </span>

              {/* Achievement Badge */}
              <div className="mt-4 p-2.5 bg-white rounded-xl border border-gray-200 text-xs font-bold text-gray-800 shadow-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>{activeTestimonial.achievement}</span>
              </div>
            </div>

            {/* Right: Story and Rating */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Body */}
                <blockquote className="text-base sm:text-lg text-gray-800 font-medium leading-relaxed italic mb-6">
                  "{activeTestimonial.story}"
                </blockquote>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex gap-1.5">
                  {testimonialsData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === currentIndex ? 'w-8 bg-brand-green' : 'w-2.5 bg-gray-300'
                      }`}
                      aria-label={`Ir para depoimento ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2.5 rounded-xl border border-gray-300 hover:bg-gray-100 text-gray-700 transition-colors"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2.5 rounded-xl bg-brand-black hover:bg-gray-800 text-white transition-colors"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5 text-brand-green" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
