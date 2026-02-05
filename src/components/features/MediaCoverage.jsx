
import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { mediaCoverageData } from '../../data/courseData';

export function MediaCoverage() {
  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] mb-12 text-center md:text-left">
            NxtWave in the media
        </h2>

        <div className="relative">
            {/* Desktop Grid / Carousel */}
            <div className="flex flex-col md:flex-row gap-6">
                {mediaCoverageData.map((article) => (
                    <div key={article.id} className="flex-1 min-w-0 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col h-full group">
                        
                        {/* Header: Logo and Date */}
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-8">
                                <img src={article.sourceLogo} alt={article.source} className="h-full w-auto object-contain" />
                            </div>
                            <span className="text-xs font-semibold text-gray-400">{article.date}</span>
                        </div>
                        
                        {/* Image */}
                        <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 mb-4 group-hover:opacity-95 transition-opacity">
                            <img src={article.image} alt="Article Thumbnail" className="w-full h-full object-cover" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col">
                            <h3 className="text-sm md:text-base font-bold text-[#334155] mb-4 line-clamp-2 md:line-clamp-3 leading-relaxed">
                                {article.title}
                            </h3>
                            
                            <div className="mt-auto pt-4 border-t border-gray-50">
                                <a href={article.link} className="inline-flex items-center text-xs md:text-sm font-bold text-[#3b82f6] hover:text-[#2563eb] transition-colors">
                                    Read Article <ArrowRight className="w-4 h-4 ml-1" />
                                </a>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            {/* Pagination / Navigation Controls (Visual only for this demo as we show all 3) */}
            <div className="flex justify-center gap-4 mt-8">
                <button className="p-1 rounded-full hover:bg-gray-100 text-gray-400"><ChevronLeft className="w-5 h-5" /></button>
                 <div className="flex gap-1 items-center">
                    <div className="w-6 h-1.5 bg-[#334155] rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                 </div>
                <button className="p-1 rounded-full hover:bg-gray-100 text-gray-400"><ChevronRight className="w-5 h-5" /></button>
            </div>

        </div>
      </div>
    </div>
  );
}
