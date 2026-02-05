
import React from 'react';
import { highlightData } from '../../data/courseData';

export function CourseHighlights() {
  return (
    <div className="bg-[#0f172a] py-8 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlightData.map((item) => (
            <div key={item.id} className="flex gap-4 items-start group">
              {/* Icon Container with subtle glow */}
              <div className={`shrink-0 p-3 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors relative overflow-hidden ${item.iconColor}`}>
                 <item.icon className="w-8 h-8 relative z-10" />
                 {/* Secondary Badge (e.g., LIVE speech bubble) */}
                 {item.secondaryBadge && (
                   <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[0.6rem] font-bold text-white bg-[#a855f7] rounded-full shadow-sm z-20">
                     {item.secondaryBadge.text}
                   </span>
                 )}
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-gray-200 font-semibold text-sm">{item.title}</h3>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[10px] font-bold text-white rounded-full ${item.badge.color}`}>
                      {item.badge.text}
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-xs leading-relaxed pr-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
