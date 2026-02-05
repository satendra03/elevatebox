
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Linkedin } from 'lucide-react';
import { testimonials } from '../../data/courseData';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };
  
  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="py-16 md:py-24 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-6">
                Your Seniors Got Placed. It's <span className="relative inline-block pb-1">
                     Your Turn Now!
                     <svg className="absolute bottom-0 left-0 w-full h-2.5 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none">
                        <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                </span>
            </h2>
            
            {/* Filter Pills (Mock Visuals only as per request for aesthetics) */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
                {['All', 'Non IT Branch to IT Job', 'Non-Engineering Degree', 'Career Gap', 'Got Into Top MNCs'].map((filter, i) => (
                    <button 
                        key={i}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                            i === 0 
                            ? 'bg-[#3b82f6] text-white border-[#3b82f6]' 
                            : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                        }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
             {/* Cards Grid */}
             <div className="flex flex-col md:flex-row gap-6 justify-center">
                {testimonials.map((testimonial) => (
                    <div 
                        key={testimonial.id}
                        className={`bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1 min-w-[300px] max-w-sm transition-all duration-500`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex gap-3">
                                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100" />
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm">{testimonial.name}</h3>
                                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                           {testimonial.companyLogo && (
                               <img src={testimonial.companyLogo} alt="Company" className="h-6 object-contain max-w-[80px]" />
                           )}
                        </div>
                        
                        <div className="relative">
                            <span className="text-4xl text-gray-200 font-serif absolute -top-4 -left-2">“</span>
                            <p className="text-gray-600 text-sm leading-relaxed relative z-10 pt-2">
                                {testimonial.quote}
                            </p>
                            <span className="text-4xl text-gray-200 font-serif absolute bottom-0 right-0 rotate-180">“</span>
                        </div>

                         <div className="mt-4 flex justify-end">
                            <Linkedin className="w-5 h-5 text-[#0077b5] cursor-pointer" />
                         </div>
                    </div>
                ))}
             </div>
             
             {/* Pagination Dots */}
             <div className="flex justify-center gap-2 mt-8">
                <button onClick={prevSlide} className="p-1 rounded-full hover:bg-gray-200 transition-colors"><ChevronLeft className="w-5 h-5 text-gray-400" /></button>
                <div className="flex gap-1.5 items-center">
                <div className="flex gap-1.5 items-center">
                    {testimonials.map((_, i) => (
                        <div 
                            key={i} 
                            className={`rounded-full transition-all duration-300 ${
                                i === activeIndex ? 'w-2.5 h-2.5 bg-[#3b82f6]' : 'w-2 h-2 bg-gray-300'
                            }`}
                        ></div>
                    ))}
                </div>
                </div>
                <button onClick={nextSlide} className="p-1 rounded-full hover:bg-gray-200 transition-colors"><ChevronRight className="w-5 h-5 text-gray-400" /></button>
             </div>

             <div className="text-center mt-8 space-y-4">
                 <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                     <span className="w-2 h-2 bg-[#3b82f6] rounded-full"></span> Batch starts today
                 </div>
                 <div className="flex justify-center gap-4">
                     <button className="px-8 py-2.5 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-lg hover:bg-[#7c4df0] transition-colors">Enroll Now</button>
                     <button className="px-6 py-2.5 text-[#8B5CF6] font-bold hover:underline">View All Reviews</button>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
}
