
import React from 'react';
import { Clock, Monitor, Box, BookOpen, CheckCircle2, Users } from 'lucide-react';
import { careerSteps } from '../../data/courseData';

export function CareerSteps() {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side - Sticky Header */}
            <div className="lg:col-span-4 relative">
                <div className="sticky top-32 space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-[1.2]">
                        Get Ready for Your <br />
                        IT Career in <span className="text-[#3b82f6]">3 Steps</span>
                        <svg className="w-32 h-2 text-[#8B5CF6] mt-1" viewBox="0 0 200 9" fill="none">
                             <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                    </h2>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span> Batch starts today
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-8 py-3 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-lg hover:bg-[#7c4df0] transition-colors w-full sm:w-auto">
                            Enroll Now
                        </button>
                        <button className="px-8 py-3 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#8B5CF6]/5 transition-colors w-full sm:w-auto">
                            Book a Free Demo
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Side - Scrollable Steps */}
            <div className="lg:col-span-8 flex flex-col gap-16 relative">
                 {/* Vertical Line connecting steps */}
                 <div className="absolute left-[19px] top-4 bottom-0 w-0.5 bg-gray-200 hidden md:block"></div>

                 {careerSteps.map((step) => (
                     <div key={step.id} className="relative pl-0 md:pl-12">
                         {/* Step Number Circle */}
                         <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1e293b] text-white font-bold flex items-center justify-center text-lg z-10 md:flex"> {/* hidden md:flex */}
                             {step.id}
                         </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                                   <span className="md:hidden w-8 h-8 rounded-full bg-[#1e293b] text-white flex items-center justify-center text-sm">{step.id}</span>
                                   {step.title}
                                </h3>
                            </div>

                            {/* Render Content Based on Type */}
                            {step.type === 'course' && (
                                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8 flex flex-col md:flex-row gap-8">
                                    <div className="space-y-4 flex-1">
                                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                                            <Clock className="w-4 h-4" /> {step.subtitle}
                                        </div>
                                         <div className="flex items-center gap-2 text-gray-600 text-sm">
                                            <Monitor className="w-4 h-4" /> {step.description}
                                        </div>
                                        
                                        <div className="pt-4">
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Courses Include</p>
                                            <div className="flex gap-4">
                                                {step.includes.map(tech => (
                                                    <div key={tech} className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded-lg min-w-[60px]">
                                                        {tech === 'HTML' && <Box className="w-6 h-6 text-orange-500" />}
                                                        {tech === 'CSS' && <Box className="w-6 h-6 text-blue-500" />}
                                                        {tech === 'Python' && <Box className="w-6 h-6 text-yellow-500" />}
                                                        {tech === 'SQL' && <Box className="w-6 h-6 text-blue-400" />}
                                                        <span className="text-[10px] font-medium text-gray-700">{tech}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        
                                         <div className="flex items-center gap-2 text-[#4B3DE3] text-sm font-semibold cursor-pointer hover:underline mt-2">
                                            <BookOpen className="w-4 h-4" /> View Curriculum
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        {/* Mockup Image Area */}
                                        <div className="rounded-xl overflow-hidden border border-gray-100 shadow-lg relative bg-gray-50 aspect-video flex items-center justify-center">
                                            <img src="https://assets.ccbp.in/frontend/react-js/nxt-watch-landing-page-img.png" alt="Mockup" className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform" />
                                            <div className="absolute bottom-4 left-4 right-4 bg-white p-3 rounded-lg shadow-md">
                                                <div className="flex justify-between items-center text-xs font-semibold mb-1">
                                                    <span>Project Status</span>
                                                    <span className="text-[#3b82f6]">75%</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-[#3b82f6] w-3/4 rounded-full"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step.type === 'tracks' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {step.tracks.map(track => (
                                        <div key={track.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                                            <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded mb-3">
                                                {track.label}
                                            </span>
                                            <h4 className="text-lg font-bold text-[#1a1a1a] mb-4 group-hover:text-[#4B3DE3] transition-colors">{track.title}</h4>
                                            
                                            <div className="space-y-2 mb-6">
                                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                                    <Clock className="w-3.5 h-3.5" /> {track.duration}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                                    <span className="w-3.5 h-3.5 flex items-center justify-center font-bold text-gray-400">₹</span> {track.salary}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                                                    <CheckCircle2 className="w-3.5 h-3.5" /> {track.seats}
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                                                {track.tech.map((t, idx) => (
                                                    <div key={idx} className="flex items-center gap-1 text-[10px] text-gray-600 bg-gray-50 px-2 py-1 rounded">
                                                        <t.icon className="w-3 h-3" /> {t.name}
                                                    </div>
                                                ))}
                                            </div>
                                            
                                            <div className="mt-4 text-[#4B3DE3] text-xs font-bold flex items-center gap-1 cursor-pointer">
                                                View Curriculum &rarr;
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {step.type === 'features' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {step.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-100 transition-all">
                                            {idx % 4 === 0 && <span className="p-2 bg-orange-100 rounded-lg"><BookOpen className="w-4 h-4 text-orange-600" /></span>}
                                            {idx % 4 === 1 && <span className="p-2 bg-purple-100 rounded-lg"><Monitor className="w-4 h-4 text-purple-600" /></span>}
                                            {idx % 4 === 2 && <span className="p-2 bg-blue-100 rounded-lg"><Users className="w-4 h-4 text-blue-600" /></span>}
                                            {idx % 4 === 3 && <span className="p-2 bg-green-100 rounded-lg"><CheckCircle2 className="w-4 h-4 text-green-600" /></span>}
                                            <span className="text-sm font-medium text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                        </div>
                     </div>
                 ))}
                 
                 {/* Decorative end cap for timeline */}
                 <div className="absolute left-[15px] bottom-0 w-3 h-3 bg-gray-300 rounded-full hidden md:block"></div>
            </div>
        </div>
      </div>
    </div>
  );
}
