
import React from 'react';
import { BookingForm } from '../forms/BookingForm';

export function Hero() {
  return (
    <div className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
      
       {/* Background Shape - Teal Blob */}
       <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[800px] h-[800px] bg-[#00bfa5] rounded-full opacity-10 blur-3xl lg:opacity-20 pointer-events-none"></div>
       <div className="absolute bottom-0 right-0 w-2/3 h-full bg-[#00D09C] rounded-l-[10rem] opacity-[0.9] hidden lg:block -z-10 translate-x-[20%] skew-x-6"></div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column: Content */}
        <div className="order-2 lg:order-1 px-4 sm:px-0">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full pl-1 pr-4 py-1 mb-8 shadow-sm">
                <span className="bg-[#FF6B00] text-white text-xs font-bold px-2 py-0.5 rounded-full uppercase">New</span>
                <span className="text-sm text-gray-600 font-medium">Intensive 3.0 to 3x your placement chances</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] leading-[1.15] mb-8">
                A Proven Program <br />
                To Make You a <br />
                <span className="text-[#FF6B00] relative inline-block">
                    QA Engineer
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                </span>
            </h1>

            {/* Testimonial Card */}
            <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100 max-w-md flex items-center gap-4 hover:shadow-lg transition-shadow duration-300">
                <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80" 
                    alt="Surya Vamsi" 
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-[#4B3DE3]/20"
                />
                <div>
                   <p className="font-bold text-gray-900 text-sm">Mechanical Engineering to <br /> ₹9 LPA Software Job</p>
                   <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500 font-medium">Surya Vamsi</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-xs text-gray-400">Mechanical Engineering</span>
                   </div>
                </div>
            </div>

            {/* Dots Pagination */}
             <div className="flex gap-1.5 mt-6 ml-4">
                <div className="w-2 h-2 rounded-full bg-[#4B3DE3]"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
             </div>
        </div>

        {/* Right Column: Form */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
            <BookingForm />
        </div>
      </div>
    </div>
  );
}
