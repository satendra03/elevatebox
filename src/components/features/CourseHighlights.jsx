
import React from 'react';
import { highlightData } from '../../data/courseData';

export function CourseHighlights() {
  return (
    <div className="bg-[#0f172a] py-16 flex items-center justify-center w-screen px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlightData.map((item) => (
            <div key={item.id} className="flex gap-4 items-start group">
              <div className={`shrink-0`}>
                 <img src={item.img} alt={item.title} className='h-16 w-16' />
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
                <p className="text-gray-400 pr-2">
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
