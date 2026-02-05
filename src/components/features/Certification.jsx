
import React from 'react';
import { certFeatures } from '../../data/courseData';

export function Certification() {
  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-12">
                <div>
                     <h2 className="text-3xl md:text-4xl text-[#1a1a1a] mb-6">
                        Get <span className="relative inline-block pb-1">
                             Certified
                             <svg className="absolute bottom-0 left-0 w-full h-2 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none">
                                <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            </svg>
                        </span>
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Yes, you'll get a certificate representing your Industry Readiness once you submit your projects and clear the pre placement test.
                    </p>
                </div>

                <div className="space-y-8">
                    {certFeatures.map((feature, idx) => (
                        <div key={idx} className="flex gap-4">
                            <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${feature.color}`}>
                                <img src={feature.image} alt={feature.title} />
                            </div>
                            <div>
                                <h4 className="text-lg text-[#1a1a1a] mb-1">{feature.title}</h4>
                                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2">
                <div className="relative rounded-xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                   <img src="/images/certificate/certificate.avif" alt="certificate" />
                </div>
            </div>
            
        </div>
        <div className="mt-12 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 pt-4">
            <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span>{" "}
            Batch starts today
          </div>
          <div className="flex items-center gap-4">
            <button className="px-8 py-2.5 bg-[#8B5CF6] text-white font-bold rounded-lg hover:bg-[#7c4df0] transition-colors mr-4">
              Book a free Demo
            </button>
            <button className="px-8 py-2.5 text-[#8B5CF6] font-bold hover:underline">
              View All Companies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
