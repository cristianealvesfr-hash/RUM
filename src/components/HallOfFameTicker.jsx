import React from 'react';
import { hallOfFameData } from '../data/testimonialsData';
import { Trophy, MapPin, Award, Sparkles, Heart, Camera } from 'lucide-react';

export const HallOfFameTicker = () => {
  // Duplicate array for seamless infinite marquee effect
  const tickerItems = [...hallOfFameData, ...hallOfFameData];

  return (
    <section id="mural" className="py-20 bg-brand-surface relative overflow-hidden border-t border-b border-gray-200/80">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green/20 text-brand-dark text-xs font-extrabold uppercase tracking-wider mb-3 border border-brand-green/30">
          <Camera className="w-4 h-4 text-brand-dark" />
          <span>#FamRunBrasil • Prova Social & Comunidade</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black tracking-tight mb-4">
          Mural da Fama FAM RUN
        </h2>

        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          Pessoas reais, de todas as idades e regiões do Brasil, superando limites e exibindo suas medalhas conquistadas.
        </p>

        {/* Community Stats Bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 mt-8 text-center">
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black block">58.400+</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Quilômetros Somados</span>
          </div>
          <div className="w-px h-8 bg-gray-300 hidden sm:block" />
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black block">2.400+</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Medalhas Entregues</span>
          </div>
          <div className="w-px h-8 bg-gray-300 hidden sm:block" />
          <div>
            <span className="text-2xl sm:text-3xl font-black text-brand-black block">26 Estados</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">+ Distrito Federal</span>
          </div>
        </div>
      </div>

      {/* Infinite Horizontal Marquee Ticker */}
      <div className="relative w-full overflow-hidden py-4">
        
        {/* Soft edge blur gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-brand-surface to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-brand-surface to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
          {tickerItems.map((item, idx) => (
            <div
              key={idx}
              className="w-72 sm:w-80 bg-white rounded-3xl overflow-hidden shadow-sport-card border border-gray-200/80 flex-shrink-0 group hover:border-brand-green transition-all"
            >
              {/* Athlete Photo with Medal */}
              <div className="relative aspect-square bg-black overflow-hidden">
                <img
                  src={item.image}
                  alt={item.athlete}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Top Badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-extrabold uppercase bg-brand-green text-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Trophy className="w-3 h-3 text-black" /> {item.badge}
                  </span>
                </div>

                {/* Bottom Photo Info */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="font-extrabold text-base leading-tight">{item.athlete}</div>
                  <div className="text-xs text-gray-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-brand-green" /> {item.city}
                  </div>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-4 bg-white flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-gray-800 block">{item.distance}</span>
                  <span className="text-gray-500 text-[11px]">{item.challenge}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-green/10 text-brand-dark flex items-center justify-center">
                  <Heart className="w-4 h-4 text-brand-dark fill-brand-green/20" />
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
