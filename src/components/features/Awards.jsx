
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Award, Trophy, Star } from 'lucide-react';
import { awards } from '../../data/courseData';

export function Awards() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % awards.length);
  };
  
  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + awards.length) % awards.length);
  };

  return (
    <div className="py-16 md:py-20 bg-[#F8FAFC] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
 
        <div className="flex items-center justify-between mb-8">
            <button onClick={prevSlide} className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors z-10"><ChevronLeft className="w-6 h-6 text-gray-600" /></button>
            
            {/* Carousel Track */}
            <div className="w-full flex justify-center perspective-1000">
                <div className="relative w-full max-w-4xl h-[400px] flex items-center justify-center">

                    
                     {/* Simplified Single Active Card Approach for Reliability */}
                     <div 
                        className={`w-full md:w-[800px] rounded-2xl p-8 md:p-12 shadow-2xl transition-all duration-500 relative overflow-hidden flex flex-col md:flex-row items-center gap-8
                            ${awards[activeIndex].bgColor}
                        `}
                     >
                        {/* Confetti Effect Background (mock) */}
                         {awards[activeIndex].hasConfetti && (
                             <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fbbf24 2px, transparent 2.5px)', backgroundSize: '30px 30px' }}></div>
                         )}

                         <div className="relative z-10 flex-1 space-y-4 text-center md:text-left">
                             {awards[activeIndex].badgeLabel && (
                                 <div className="inline-block px-3 py-1 bg-yellow-400 text-black text-xs font-bold rounded-full mb-2 uppercase tracking-wider">
                                     {awards[activeIndex].badgeLabel}
                                 </div>
                             )}
                             
                             <div>
                                 {awards[activeIndex].subtitle && <p className="text-blue-200 text-lg font-medium">{awards[activeIndex].subtitle}</p>}
                                 <h3 className={`text-3xl md:text-5xl font-bold ${awards[activeIndex].accentColor} mb-4 leading-tight`}>
                                     {awards[activeIndex].title} <span className="text-white">{awards[activeIndex].year}</span>
                                 </h3>
                             </div>

                             <p className={`${awards[activeIndex].textColor} text-lg md:text-xl opacity-90 leading-relaxed`}>
                                 {awards[activeIndex].description}
                             </p>
                             
                             {/* Decorative Line */}
                             <div className="w-20 h-1 bg-yellow-400 rounded-full mx-auto md:mx-0 mt-6"></div>
                         </div>

                         {/* Image/Logo Side */}
                         <div className="relative z-10 w-full md:w-1/3 flex justify-center">
                             {awards[activeIndex].image ? (
                                <div className="border-4 border-white/20 rounded-xl overflow-hidden shadow-lg w-48 h-48 md:w-56 md:h-56">
                                     <img src={awards[activeIndex].image} alt="Award" className="w-full h-full object-cover" />
                                </div>
                             ) : (
                                <div className="w-40 h-40 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                                     <img src={awards[activeIndex].logo} alt="Logo" className="w-24 h-24 object-contain" />
                                </div>
                             )}
                         </div>

                     </div>
                </div>
            </div>

            <button onClick={nextSlide} className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors z-10"><ChevronRight className="w-6 h-6 text-gray-600" /></button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-4">
            {awards.map((_, idx) => (
                <div 
                    key={idx} 
                    className={`w-2 h-2 rounded-full transition-all ${idx === activeIndex ? 'w-6 bg-[#8B5CF6]' : 'bg-gray-300'}`}
                />
            ))}
        </div>
        
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mt-8">
            <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span> Batch starts today
        </div>
        
         <div className="flex justify-center gap-4 mt-6">
             <button className="px-8 py-2.5 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-lg hover:bg-[#7c4df0] transition-colors">Enroll Now</button>
             <button className="px-8 py-2.5 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#F3E8FF] transition-colors">Book a Free Demo</button>
         </div>

      </div>
    </div>
  );
}
