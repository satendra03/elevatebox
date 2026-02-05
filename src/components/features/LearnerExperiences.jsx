
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { learnerVideos } from '../../data/courseData';

export function LearnerExperiences() {
  const [startIndex, setStartIndex] = useState(0);

  // Responsive items per view: Mobile 1, Desktop 3
  // Simple logic for next/prev
  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % learnerVideos.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + learnerVideos.length) % learnerVideos.length);
  };

  // We want to show 3 items at a time on desktop
  // We can just slice the array dynamically to handle the wrap-around visual
  const getVisibleItems = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
        items.push(learnerVideos[(startIndex + i) % learnerVideos.length]);
    }
    return items;
  };

  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] mb-12 text-center md:text-left">
            Hear NxtWave learners' experiences
        </h2>

        <div className="relative">
             {/* Nav Buttons */}
             <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 hidden md:block">
                <button onClick={prevSlide} className="p-2 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors border border-gray-100">
                    <ChevronLeft className="w-6 h-6 text-gray-600" />
                </button>
             </div>
             <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 hidden md:block">
                <button onClick={nextSlide} className="p-2 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors border border-gray-100">
                    <ChevronRight className="w-6 h-6 text-gray-600" />
                </button>
             </div>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Mobile View: Just show one active */}
                <div className="md:hidden">
                    <VideoCard video={learnerVideos[startIndex]} />
                     <div className="flex justify-center gap-4 mt-6">
                        <button onClick={prevSlide}><ChevronLeft /></button>
                        <button onClick={nextSlide}><ChevronRight /></button>
                    </div>
                </div>

                {/* Desktop View: Show 3 */}
                <div className="hidden md:flex gap-6 w-full">
                    {getVisibleItems().map((video, idx) => (
                        <div key={`${video.id}-${idx}`} className="flex-1">
                            <VideoCard video={video} />
                        </div>
                    ))}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}

function VideoCard({ video }) {
    return (
        <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
             {/* Thumbnail Container */}
             <div className="relative aspect-video bg-gray-200">
                 <img src={video.image} alt={video.title} className="w-full h-full object-cover" />
                 
                 {/* Play Button Overlay */}
                 <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                     <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                         <Play className="w-6 h-6 text-white fill-current" />
                     </div>
                 </div>
                 
                 {/* Top Left Logo (Mock) */}
                 <div className="absolute top-3 left-3 bg-white p-1 rounded-sm">
                     <span className="text-[10px] font-bold text-blue-800">NXT WAVE</span>
                 </div>
             </div>
             
             {/* Content Overlay (styled like the image - purple/blue gradient at bottom with text) */}
            <div className="bg-[#1E1E2E] p-4 text-white relative">
                {/* Decorative curve potentially, but let's stick to simple card for robustness */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-orange-400 to-yellow-400"></div>

                 <h3 className="font-bold text-lg mb-1 line-clamp-1">{video.title}</h3>
                 <p className="text-sm text-gray-300">{video.role}</p>
                 
                 {/* Badge/Tag overlay often seen in these designs */}
                 <div className="absolute bottom-4 right-4 bg-orange-500/20 text-orange-400 text-xs px-2 py-1 rounded border border-orange-500/50">
                    Alumni
                 </div>
            </div>
        </div>
    )
}
