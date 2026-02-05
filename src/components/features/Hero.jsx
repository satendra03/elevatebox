import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { BookingForm } from "../forms/BookingForm";
import { testimonials } from "../../data/courseData";

export function Hero() {
  const positions = [
    "Full Stack Developer",
    "QA Engineer",
    "Software Developer",
    "Data Analyst",
  ];
  return (
    <div className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Shape - Teal Blob */}
      <div className="absolute -bottom-20 -right-20 w-[800px] h-[800px] bg-[#00bfa5] rounded-full opacity-50 blur-3xl lg:opacity-20 pointer-events-none"></div>

      <div className="grid grid-cols-1 relative lg:grid-cols-2 gap-16 z-10">
        {/* Left Column: Content */}
        <div className="order-1 lg:order-1 pt-10">
          {/* Badge */}
          <div className="inline-flex w-full items-center gap-2 bg-white border border-gray-200 rounded-full pl-1 pr-4 py-1 mb-8 shadow-sm">
            <span className="bg-[#FF6B00] text-white text-xs px-2 py-1 rounded-full uppercase">
              New
            </span>
            <span className="text-sm text-gray-600">
              Intensive 3.0 to 3x your placement chances
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a1a1ad7] leading-[1.1] mb-8">
            A Proven Program <br />
            To Make You a <br />
            <span className="text-[#FF6B00] relative inline-block">
              {positions[0]}
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-[#8B5CF6]"
                viewBox="0 0 200 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Testimonial Swiper */}
          <div className="max-w-md">
            <style jsx global>{`
              .hero-swiper-pagination .swiper-pagination-bullet {
                width: 8px;
                height: 8px;
                background-color: #d1d5db;
                opacity: 1;
              }
              .hero-swiper-pagination .swiper-pagination-bullet-active {
                background-color: #4b3de3;
                width: 20px;
                border-radius: 4px;
                transition: width 0.3s ease;
              }
            `}</style>
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={10}
              slidesPerView={1}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
              pagination={{
                clickable: true,
                el: ".hero-swiper-pagination",
              }}
              className="pb-0!"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide
                  key={testimonial.id}
                  className="pb-2 pl-1 pt-1 pr-1"
                >
                  <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-shadow duration-300 cursor-grab active:cursor-grabbing">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-[#4B3DE3]/20 shrink-0"
                    />
                    <div>
                      <p className="font-bold text-gray-900 text-sm line-clamp-2 leading-tight">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-xs text-gray-500 font-medium">
                          {testimonial.name}
                        </span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-xs text-[#4B3DE3] font-bold bg-[#4B3DE3]/10 px-1.5 py-0.5 rounded">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Pagination Container */}
            <div className="hero-swiper-pagination flex gap-1.5 mt-6 ml-4"></div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative mt-6">
          <div className="flex flex-col items-center">
            <BookingForm />
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
              <span>Product of</span>
              <img src="/svg/nxtwave-logo.svg" alt="logo" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
