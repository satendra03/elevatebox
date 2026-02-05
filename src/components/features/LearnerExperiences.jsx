import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { learnerVideos } from "../../data/courseData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function LearnerExperiences() {
  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl text-[#1e293b] mb-12 text-center md:text-left">
          Hear NxtWave learners' experiences
        </h2>

        <div className="relative flex items-center justify-center gap-4">
          {/* Nav Button - Prev */}
          <div className="learner-prev-btn p-3 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100 hidden md:flex items-center justify-center shrink-0 z-10">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={{
              prevEl: ".learner-prev-btn",
              nextEl: ".learner-next-btn",
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            loop={true}
            className="w-full"
          >
            {learnerVideos.map((video) => (
              <SwiperSlide key={video.id}>
                <div className="relative group rounded-xl overflow-hidden shadow-lg border border-gray-100 bg-white h-full flex flex-col">
                  {/* Video Container */}
                  <div className="relative aspect-video bg-gray-900">
                    {video.videoId ? (
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${video.videoId}?rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      ></iframe>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white">
                        Video Unavailable
                      </div>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Nav Button - Next */}
          <div className="learner-next-btn p-3 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100 hidden md:flex items-center justify-center shrink-0 z-10">
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
