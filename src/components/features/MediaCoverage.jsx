import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { mediaCoverageData } from "../../data/courseData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function MediaCoverage() {
  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl text-[#1e293b] mb-12 text-center md:text-left">
          NxtWave in the media
        </h2>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={{
              prevEl: ".media-prev",
              nextEl: ".media-next",
            }}
            pagination={{
              clickable: true,
              el: ".media-pagination",
            }}
            className="pb-8"
          >
            {mediaCoverageData.map((article) => (
              <SwiperSlide key={article.id} className="h-auto">
                <div className="flex flex-col h-full bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6 group">
                  {/* Header: Logo and Date */}
                  <div className="flex justify-between items-center mb-6 h-8">
                    <div className="h-6 md:h-8">
                      <img
                        src={article.sourceLogo}
                        alt={article.source}
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-gray-500">
                      {article.date}
                    </span>
                  </div>

                  {/* Image */}
                  <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 mb-6 group-hover:opacity-95 transition-opacity">
                    <img
                      src={article.image}
                      alt="Article Thumbnail"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-base md:text-lg font-medium text-[#1e293b] mb-4 line-clamp-3 leading-snug">
                      {article.title}
                    </h3>

                    <div className="mt-auto">
                      <a
                        href={article.link}
                        className="inline-flex items-center text-sm font-semibold text-[#2563eb] hover:underline transition-all"
                      >
                        Read Article <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination / Navigation Controls */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button className="media-prev p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer disabled:opacity-50">
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Custom Pagination Container */}
            <div className="media-pagination w-auto! flex gap-2 child:!w-2 child:!h-2 child:!bg-gray-300 child:!opacity-100 [&_.swiper-pagination-bullet-active]:w-6! [&_.swiper-pagination-bullet-active]:bg-[#334155]! [&_.swiper-pagination-bullet-active]:rounded-full! transition-all"></div>

            <button className="media-next p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer disabled:opacity-50">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
