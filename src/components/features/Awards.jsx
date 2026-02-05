import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { awards } from "../../data/courseData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Manipulation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function Awards() {
  return (
    <div className="py-16 md:py-20 bg-[#F8FAFC] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-center gap-4 md:gap-8">
          {/* Custom Navigation Buttons - Left */}
          <div className="swiper-button-prev-custom p-3 rounded-full  shadow-md hover:bg-gray-100 transition-colors cursor-pointer shrink-0 border border-gray-100 hidden md:flex items-center justify-center">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay, Manipulation]}
            spaceBetween={30}
            slidesPerView={1}
            grabCursor={true}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            className="w-full max-w-4xl py-8"
          >
            {awards.map((award, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`w-full rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8 ${award.bgColor} min-h-[400px]`}
                >
                  {/* Confetti Effect Background (mock) */}
                  {award.hasConfetti && (
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, #fbbf24 2px, transparent 2.5px)",
                        backgroundSize: "30px 30px",
                      }}
                    ></div>
                  )}

                  <div className="relative z-10 flex-1 space-y-4 text-center md:text-left">
                    {award.badgeLabel && (
                      <div className="inline-block px-3 py-1 bg-yellow-400 text-black text-xs font-bold rounded-full mb-2 uppercase tracking-wider">
                        {award.badgeLabel}
                      </div>
                    )}

                    <div>
                      {award.subtitle && (
                        <p className="text-blue-200 text-lg font-medium">
                          {award.subtitle}
                        </p>
                      )}
                      <h3
                        className={`text-3xl md:text-5xl font-bold ${award.accentColor} mb-4 leading-tight`}
                      >
                        {award.title}{" "}
                        <span className="text-white">{award.year}</span>
                      </h3>
                    </div>

                    <p
                      className={`${award.textColor} text-lg md:text-xl opacity-90 leading-relaxed`}
                    >
                      {award.description}
                    </p>

                    {/* Decorative Line */}
                    <div className="w-20 h-1 bg-yellow-400 rounded-full mx-auto md:mx-0 mt-6"></div>
                  </div>

                  {/* Image/Logo Side */}
                  <div className="relative z-10 w-full md:w-1/3 flex justify-center">
                    {award.image ? (
                      <div className="border-4 border-white/20 rounded-xl overflow-hidden shadow-lg w-48 h-48 md:w-56 md:h-56">
                        <img
                          src={award.image}
                          alt="Award"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-40 h-40 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                        <img
                          src={award.logo}
                          alt="Logo"
                          className="w-24 h-24 object-contain"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons - Right */}
          <div className="swiper-button-next-custom p-3 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors cursor-pointer shrink-0 border border-gray-100 hidden md:flex items-center justify-center">
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mt-8">
          <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span>{" "}
          Batch starts today
        </div>

        <div className="flex justify-center gap-4 mt-6">
          <button className="px-8 py-2.5 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-lg hover:bg-[#7c4df0] transition-colors">
            Enroll Now
          </button>
          <button className="px-8 py-2.5 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#F3E8FF] transition-colors">
            Book a Free Demo
          </button>
        </div>
      </div>
    </div>
  );
}
