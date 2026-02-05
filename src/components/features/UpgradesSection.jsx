
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Play } from 'lucide-react';
import { upgradesData } from '../../data/courseData';

export function UpgradesSection() {
  const [showAll, setShowAll] = useState(false);
  
  // Define how many items to show initially
  const visibleItems = showAll ? upgradesData : upgradesData.slice(0, 4);

  return (
    <div className="py-16 md:py-24 bg-[#F6F9FB] relative overflow-hidden">
        
       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16 relative">
                 {/* <span className="inline-block px-3 py-1 rounded-full bg-[#FF6B00] text-white text-xs font-bold uppercase mb-4 tracking-wider">New</span> */}
                 <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1a1a1a]">
                    The All New Intensive 3.0 Upgrades to <br />
                    <span className="relative inline-block pb-2">
                         Supercharge Your Career
                         {/* Purple underline SVG path */}
                         <svg className="absolute bottom-0 left-0 w-full h-3 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none" preserveAspectRatio="none">
                            <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                    </span>
                 </h2>
            </div>

            {/* Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 transition-all duration-500 ease-in-out`}>
                {visibleItems.map((item) => (
                    <div key={item.id} className="flex gap-6 items-start group animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
                        <img src={item.img} alt={item.title} className="h-20" />
                        <div>
                            <h3 className="text-lg font-bold text-[#1a1a1a] mb-2 group-hover:text-[#4B3DE3] transition-colors">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* View Toggle */}
            <div className="mt-12 text-center">
                <button 
                    onClick={() => setShowAll(!showAll)}
                    className="inline-flex items-center gap-2 text-[#4B3DE3] hover:text-[#382bf0] font-semibold text-sm transition-colors group"
                >
                    {showAll ? 'Hide All Upgrades' : 'Show all Upgrades'}
                    {showAll ? (
                        <ChevronUp className="w-4 h-4" />
                    ) : (
                        <ChevronDown className="w-4 h-4" />
                    )}
                </button>
            </div>

       </div>
    </div>
  );
}
