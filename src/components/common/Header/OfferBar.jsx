
import React from 'react';
import { ArrowRight } from 'lucide-react';

export function OfferBar() {
  return (
    <div 
      className="bg-black/90 text-white flex justify-center items-center relative h-16 px-4 py-2 sm:py-3 text-center text-xs sm:text-sm overflow-hidden"
    >
      <div className="absolute inset-0 w-full flex items-center justify-between">
        <img src="/images/offer-bg.webp" alt="offer-bg" />
        <img src="/images/offer-bg.webp" alt="offer-bg" />
      </div>
      <div className="relative z-10 flex items-center justify-center gap-2 flex-wrap">
        <span role="img" aria-label="party" className="text-lg">🎉</span>
        <span className="text-[#D9F99D]">NxtWave Intensive Offline Center</span>
        <span className="text-[#D9F99D]">is starting in Hyderabad.</span>
        <a href="#" className="inline-flex items-center gap-1 text-white hover:text-[#D9F99D] transition-colors underline decoration-[#D9F99D] decoration-1 underline-offset-4 ml-1">
          Check It Out <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
