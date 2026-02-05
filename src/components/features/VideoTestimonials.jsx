import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { videoTestimonials } from "../../data/courseData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function VideoTestimonials() {
  /* eslint-disable no-unused-vars */
  const activeVideo = videoTestimonials[0];
  /* eslint-enable no-unused-vars */

  const getVideoId = (url) => {
    const match = url.match(/vi\/([a-zA-Z0-9_-]+)\//);
    return match ? match[1] : null;
  };

  const videoId = getVideoId(activeVideo.thumbnail);

  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-12">
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl leading-tight">
              Why <span className="text-[#3b82f6]">Top Companies</span> Prefer{" "}
              <br />
              NxtWave Students
            </h2>
            <p className="text-gray-400 text-lg max-w-xl">
              NxtWave students carved a name for themselves in the IT industry.
              Hear it directly from the CEOs, CXOs and HRs of tech companies.
            </p>
          </div>

          <div className="lg:w-1/2 w-full flex items-center justify-center">
            {/* Main Video Player */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
              {videoId ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?rel=0&autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
        </div>

        {/* Thumbnails Carousel */}
        <div className="w-full relative px-8">
          {/* Swiper Custom Navigation Buttons */}
          <div className="swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 text-gray-800 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 cursor-pointer transition-transform hover:scale-105 border border-gray-100">
            <ChevronLeft className="w-6 h-6" />
          </div>
          <div className="swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 text-gray-800 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 cursor-pointer transition-transform hover:scale-105 border border-gray-100">
            <ChevronRight className="w-6 h-6" />
          </div>

          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-8 px-2"
          >
            {videoTestimonials.map((video) => {
              const itemVideoId = getVideoId(video.thumbnail);
              return (
                <SwiperSlide key={video.id}>
                  <div className="relative rounded-xl overflow-hidden shadow-md group border border-gray-100 bg-white">
                    <div className="relative aspect-video">
                      {itemVideoId ? (
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube.com/embed/${itemVideoId}?rel=0`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        ></iframe>
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <p className="text-gray-500 text-sm">
                            Video unavailable
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
        <div className="mt-12 flex flex-col items-center justify-center gap-4">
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
