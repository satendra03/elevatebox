
import React from 'react';
import { hiringCompanies } from '../../data/courseData';

export function HiringPartners() {
  return (
    <div className="py-16 bg-white text-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
         <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-12">
            2000+ Companies <br />
            <span className="relative inline-block pb-1">
                 Hired NxtWave Learners
                 <svg className="absolute bottom-0 left-0 w-full h-2 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none">
                    <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
            </span>
        </h2>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
            {hiringCompanies.map((logo, index) => (
                <div key={index} className="w-24 md:w-32 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 grayscale hover:grayscale-0 opacity-80 hover:opacity-100">
                    <img src={logo} alt="Company Logo" className="max-w-full max-h-full object-contain" />
                </div>
            ))}
        </div>

        <div className="mt-12">
            <button className="px-8 py-2.5 bg-[#8B5CF6] text-white font-bold rounded-lg hover:bg-[#7c4df0] transition-colors mr-4">
                Book a free Demo
            </button>
             <button className="px-8 py-2.5 text-[#8B5CF6] font-bold hover:underline">
                View All Companies
            </button>
        </div>
      </div>
    </div>
  );
}
