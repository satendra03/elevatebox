
import React from 'react';
import { X, Check } from 'lucide-react';
import { comparisonData } from '../../data/courseData';

export function ComparisonTable() {
  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] mb-12 text-center md:text-left">
            Why Join Intensive?
        </h2>

        <div className="overflow-x-auto pb-4">
            <div className="min-w-[800px]">
                {/* Header Row */}
                <div className="grid grid-cols-12 gap-0">
                    <div className="col-span-4 p-6 bg-white rounded-tl-xl border-b border-gray-100 flex items-center">
                        {/* Empty Top Left Cell */}
                    </div>
                    
                    {/* Intensive Column Header */}
                    <div className="col-span-4 p-6 bg-[#8B5CF6] text-white text-center font-bold text-lg rounded-t-xl relative">
                        Intensive 3.0
                    </div>

                    {/* Others Column Header */}
                    <div className="col-span-4 p-6 bg-[#E2E8F0] text-[#475569] text-center font-bold text-lg rounded-tr-xl">
                        Other Coaching Institutes
                    </div>
                </div>

                {/* Data Rows */}
                {comparisonData.map((row, index) => (
                    <div key={index} className="grid grid-cols-12 gap-0 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                        
                        {/* Parameter Label */}
                        <div className="col-span-4 p-6 text-[#334155] font-bold text-sm md:text-base flex items-center bg-[#F8FAFC]/50 border-r border-gray-100">
                            {row.parameter}
                        </div>

                        {/* Intensive Data Cell */}
                        <div className="col-span-4 p-6 text-center flex flex-col items-center justify-center border-l-2 border-r-2 border-[#8B5CF6] relative">
                             {/* Background Layer for column highlighting */}
                             <div className="absolute inset-0 bg-white -z-10"></div>
                             
                             {typeof row.intensive === 'string' ? (
                                 <p className="text-[#334155] font-medium text-sm md:text-base leading-relaxed">
                                     {row.intensive}
                                 </p>
                             ) : row.intensive.type === 'logos' ? (
                                 <div className="flex flex-col items-center gap-2">
                                     <span className="text-xs text-gray-500 mb-1">Recognized by</span>
                                     <div className="flex gap-4 items-center">
                                         {/* Mock Logos for NSDC and NASSCOM - In a real app, use actual SVGs/Images */}
                                         <div className="h-8 flex items-center">
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/National_Skill_Development_Corporation_%28NSDC%29_Logo.jpg/1200px-National_Skill_Development_Corporation_%28NSDC%29_Logo.jpg" alt="NSDC" className="h-8 object-contain mix-blend-multiply" />
                                         </div>
                                         <div className="h-6 flex items-center">
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/NASSCOM_logo.svg/2560px-NASSCOM_logo.svg.png" alt="NASSCOM" className="h-4 object-contain" />
                                         </div>
                                     </div>
                                 </div>
                             ) : (
                                 <span className="text-[#334155]">{row.intensive}</span>
                             )}
                        </div>

                        {/* Others Data Cell */}
                        <div className="col-span-4 p-6 text-center flex items-center justify-center bg-gray-50/30">
                            {typeof row.others === 'string' ? (
                                <p className="text-[#64748b] text-sm md:text-base">{row.others}</p>
                            ) : row.others.type === 'cross' ? (
                                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                                    <X className="w-5 h-5 text-red-500" />
                                </div>
                            ) : null}
                        </div>

                    </div>
                ))}
                
                {/* Visual Bottom Border for Intensive Column */}
                <div className="grid grid-cols-12 gap-0">
                     <div className="col-span-4"></div>
                     <div className="col-span-4 h-2 bg-[#8B5CF6] rounded-b-xl shadow-sm"></div>
                     <div className="col-span-4"></div>
                </div>

            </div>
        </div>
        
      </div>
    </div>
  );
}
