
import React from 'react';
import { ArrowRight } from 'lucide-react';

export function OfferBar() {
  return (
    <div className="bg-[#0b0f19] text-white relative px-4 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium overflow-hidden">
      {/* Decorative background elements trying to mimic the 'fireworks' or festive vibe */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 w-20 h-20 bg-linear-to-r from-yellow-500 to-red-500 rounded-full blur-xl"></div>
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-20 h-20 bg-linear-to-r from-blue-500 to-purple-500 rounded-full blur-xl"></div>
      </div>
      
      <div className="relative z-10 flex items-center justify-center gap-2 flex-wrap">
        <span role="img" aria-label="party" className="text-lg">🎉</span>
        <span className="text-yellow-400 font-bold">NxtWave Intensive Offline Center</span>
        <span className="text-gray-200">is starting in Hyderabad.</span>
        <a href="#" className="inline-flex items-center gap-1 text-white hover:text-yellow-400 transition-colors underline decoration-yellow-400 decoration-1 underline-offset-4 font-bold ml-1">
          Check It Out <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
