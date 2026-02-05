
import React from 'react';
import { Building2, Briefcase } from 'lucide-react';
import { studentPlacements } from '../../data/courseData';

export function PlacementStats() {
  return (
    <div className="py-16 bg-white overflow-hidden relative">
      {/* Background decoration lines */}
      <div className="absolute left-0 top-0 w-full h-full opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        
        {/* Left Stats Panel */}
        <div className="lg:w-1/3 space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight">
                Trusted by <span className="text-[#3b82f6]">Thousands</span> to <br />
                Become IT <span className="relative inline-block pb-1">
                     Professionals
                     <svg className="absolute w-full h-2 bottom-0 left-0 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none">
                         <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                     </svg>
                </span>
            </h2>

            <div className="space-y-4">
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-blue-600 font-bold text-lg">2000+ Companies</h4>
                        <p className="text-sm text-gray-600">Hired NxtWave Learners</p>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <div className="p-3 bg-purple-100 text-[#4B3DE3] rounded-lg">
                        <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-[#4B3DE3] font-bold text-lg">₹38 LPA</h4>
                        <p className="text-sm text-gray-600">Highest package</p>
                    </div>
                </div>
            </div>

             <div className="flex items-center gap-2 text-sm text-gray-600 pt-4">
                <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span> Batch starts today
            </div>

             <div className="flex flex-col sm:flex-row gap-3">
                 <button className="px-8 py-3 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-md hover:bg-[#7c4df0] transition-colors"> Enroll Now </button>
                 <button className="px-8 py-3 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#F3E8FF] transition-colors"> Book a Free Demo </button>
             </div>
        </div>

        {/* Right Student Grid */}
        <div className="lg:w-2/3">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mask-fade-right">
                 {studentPlacements.map((student, idx) => (
                     <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3">
                         <img src={student.image} alt={student.name} className="w-12 h-12 rounded-full object-cover" />
                         <div>
                             <h5 className="font-bold text-xs text-gray-900 line-clamp-1">{student.name}</h5>
                             <p className="text-[10px] text-gray-500 mb-1 line-clamp-1">{student.role}</p>
                             <div className="h-5 flex items-center">
                                 <img src={student.logo} alt={student.company} className="max-h-full max-w-[60px] object-contain ml-0" />
                             </div>
                         </div>
                     </div>
                 ))}
                 {/* Visual indicator that there are more */}
                 <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 border-dashed flex items-center justify-center text-gray-400 text-sm font-medium">
                     + Many More
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
}
