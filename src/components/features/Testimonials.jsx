
import React, { useState } from 'react';
import { Linkedin, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { testimonials } from '../../data/courseData';

export function Testimonials() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All', 
    'Non IT Branch to IT Job', 
    'Non-Engineering Degree', 
    'Career Gap', 
    'Got Into Top MNCs',
    'Non IT job to IT job'
  ];

  const filteredTestimonials = activeCategory === 'All' 
    ? testimonials 
    : testimonials.filter(t => t.category === activeCategory);

  return (
    <div className="py-16 md:py-24 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
             <h2 className="text-3xl font-medium md:text-4xl text-[#1a1a1a] mb-6">
                Your Seniors Got Placed. It's <span className="relative inline-block pb-1">
                     Your Turn Now!
                     <svg className="absolute bottom-0 left-0 w-full h-2.5 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none">
                        <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                </span>
            </h2>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-3 mt-8">
                {categories.map((filter) => (
                    <button 
                        key={filter}
                        onClick={() => setActiveCategory(filter)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                            activeCategory === filter 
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
        <div className="relative group">
             
             {/* Custom Navigation Buttons */}
             <button className="testimonial-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 w-10 h-10 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center text-gray-600 hover:text-[#4B3DE3] transition-colors disabled:opacity-50">
                 <ChevronLeft className="w-6 h-6" />
             </button>
             <button className="testimonial-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 w-10 h-10 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center text-gray-600 hover:text-[#4B3DE3] transition-colors disabled:opacity-50">
                 <ChevronRight className="w-6 h-6" />
             </button>

             <Swiper
                // Key forces re-render when category changes, resetting swiper position
                key={activeCategory}
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={24}
                slidesPerView={1}
                navigation={{
                    prevEl: '.testimonial-prev',
                    nextEl: '.testimonial-next',
                }}
                pagination={{ clickable: true, dynamicBullets: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                breakpoints={{
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                className="pb-12! px-1!"
             >
                {filteredTestimonials.length > 0 ? (
                    filteredTestimonials.map((testimonial) => (
                    <SwiperSlide key={testimonial.id} className="">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px] flex flex-col">
                            <div className="flex flex-col justify-between items-start mb-4">
                                <div className="flex w-full items-center justify-between">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                                    <img src={testimonial.companyLogo} alt="Company" className="h-6 object-contain max-w-[80px]" />
                                </div>
                                <div className="flex pt-3 w-full items-center justify-between">
                                    <div className="flex flex-col justify-center">
                                        <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                    <Linkedin className="w-4 h-4 text-[#4B3DE3]" />
                                </div>
                           
                        
                        </div>
                            
                            <div className="relative flex-1 bg-[#f6f9fb] h-64 flex items-center justify-center">
                                <span className="text-4xl text-gray-200 font-serif absolute top-4 scale-200 left-2">“</span>
                                <p className="text-gray-600 leading-relaxed relative z-10 pt-2">
                                    {testimonial.quote}
                                </p>
                                <span className="text-4xl text-gray-200 font-serif absolute bottom-4 right-2 rotate-180 scale-200">“</span>
                            </div>
                        </div>
                    </SwiperSlide>
                ))
            ) : (
                <div className="text-center py-10 w-full col-span-full">
                     <p className="text-gray-500">No testimonials found for this category.</p>
                </div>
            )}
            </Swiper>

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
