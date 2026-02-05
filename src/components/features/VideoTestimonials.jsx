
import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { videoTestimonials } from '../../data/courseData';

export function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState(videoTestimonials[0]);

  return (
    <div className="py-20 bg-[#0b0f19] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-collg:flex-row gap-12 items-center">
            
            <div className="lg:w-1/2 space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                    Why <span className="text-[#3b82f6]">Top Companies</span> Prefer <br />
                    NxtWave Students
                </h2>
                <p className="text-gray-400 text-lg max-w-xl">
                    NxtWave students carved a name for themselves in the IT industry. Hear it directly from the CEOs, CXOs and HRs of tech companies.
                </p>
            </div>

            <div className="lg:w-1/2 w-full">
                {/* Main Video Player */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10 group mb-6">
                    <img src={activeVideo.thumbnail} alt={activeVideo.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-red-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                            <Play className="w-8 h-8 text-white fill-current ml-1" />
                        </div>
                    </div>
                </div>

                {/* Thumbnails Carousel */}
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {videoTestimonials.map((video) => (
                        <div 
                            key={video.id} 
                            onClick={() => setActiveVideo(video)}
                            className={`shrink-0 w-48 cursor-pointer transition-all ${activeVideo.id === video.id ? 'opacity-100 ring-2 ring-[#FF6B00] rounded-xl' : 'opacity-60 hover:opacity-100'}`}
                        >
                            <div className="relative aspect-video rounded-xl overflow-hidden mb-2">
                                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                     <Play className="w-6 h-6 text-white/80 fill-current" />
                                </div>
                            </div>
                            <h4 className="text-sm font-bold line-clamp-1">{video.title}</h4>
                            <p className="text-xs text-gray-400">{video.author}, {video.role}</p>
                        </div>
                    ))}
                </div>
            </div>
            
        </div>
      </div>
    </div>
  );
}
