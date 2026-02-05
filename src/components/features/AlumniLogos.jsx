
import React from 'react';

export function AlumniLogos() {
  return (
    <div className="py-16 bg-white border-b border-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-12">
            Your <span className="relative inline-block">
                Trainers
                <svg className="absolute w-full h-2 -bottom-1 left-0 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
            </span> are Alumni of
        </h2>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <img src="/images/alumni/1.avif" alt="alumni" />
        </div>
        
        <p className="mt-4 text-sm text-gray-500 font-medium tracking-wide">and many more...</p>
      </div>
    </div>
  );
}
