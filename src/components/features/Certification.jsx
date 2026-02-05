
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
                     <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-6">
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
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-[#1a1a1a] mb-1">{feature.title}</h4>
                                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2">
                <div className="relative rounded-xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                     {/* Placeholder for Certificate Image */}
                     <div className="bg-[#fdfcf5] aspect-4/3 relative flex flex-col items-center justify-center p-8 border-10 border-[#2c2c2c]">
                         <div className="absolute top-4 left-4 text-[#C5A059] font-serif italic text-xl">INTENSIVE</div>
                         <div className="text-center space-y-4 w-full">
                             <h3 className="text-[#C5A059] text-3xl font-serif tracking-widest uppercase mb-2">Certificate</h3>
                             <p className="text-xs uppercase tracking-widest text-gray-400">of Specialization</p>
                             
                             <div className="w-24 h-24 mx-auto bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold shadow-lg mb-4">
                                 GOLD
                             </div>

                             <div className="border-b border-gray-300 w-2/3 mx-auto mb-2"></div>
                             <h2 className="text-2xl font-serif text-gray-800">Your Name</h2>
                             
                             <p className="text-xs text-gray-500 max-w-xm mx-auto">
                                 You have successfully completed the <span className="font-bold">Full Stack Development with MERN Specialization</span>.
                             </p>
                         </div>
                     </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
