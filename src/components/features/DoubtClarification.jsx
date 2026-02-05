
import React from 'react';
import { Users, Clock } from 'lucide-react';

export function DoubtClarification() {
  return (
    <div className="py-16 bg-linear-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
            Get Your <span className="relative inline-block">
                Doubts Clarified
                 <svg className="absolute w-full h-2 -bottom-1 left-0 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
            </span>
            <br />
            Faster than in Offline Classes
          </h2>
          <p className="text-gray-600">
             Our highly motivated team of experts are ready to help you with your doubts from <span className="font-bold text-gray-900">9AM - 9PM Everyday</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mentors Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group hover:shadow-md transition-all">
             {/* Abstract Background Rays */}
             <div className="absolute inset-0 bg-linear-to-r from-purple-50 to-transparent opacity-50 pointer-events-none"></div>
             
             <div className="relative z-10 shrink-0">
                {/* Visual Representation of Mentors */}
                 <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                         <div key={i} className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-gray-200 shadow-sm relative z-${i}`}>
                             <Users className="w-6 h-6 text-gray-500" />
                         </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-600 relative z-10">
                        +1500
                    </div>
                </div>
            </div>

            <div className="flex-1 text-center md:text-left relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">1500+ Mentors to Resolve Your Doubts</h3>
                <p className="text-sm text-gray-500 mb-6">Including Subject Matter Experts, IITians, Teaching Assistants, NxtWave Alumni, etc.</p>
                <button className="px-6 py-2 bg-[#8B5CF6] text-white text-sm font-bold rounded-lg hover:bg-[#7c4df0] transition-colors shadow-lg shadow-purple-200">
                    Book a free Demo
                </button>
            </div>
          </div>

          {/* Doubts Resolved Card - Dark Theme */}
            <div className="bg-[#0b0f19] rounded-2xl p-8 shadow-sm border border-gray-800 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
                 {/* Decorative Elements */}
                 <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"></div>
                 <div className="absolute left-10 bottom-0 w-24 h-24 bg-purple-500/20 blur-3xl rounded-full"></div>
                 
                 <div className="flex-1 relative z-10 text-center md:text-left">
                     <h3 className="text-3xl font-bold text-[#FF6B00] mb-1">1000+ Doubts</h3>
                     <p className="text-gray-300 text-lg mb-2">are resolved within</p>
                     <p className="text-white text-2xl font-bold border-b-2 border-white/20 inline-block pb-1">15 minutes Everyday !</p>
                 </div>

                 <div className="relative z-10">
                     <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/5">
                         <Clock className="w-12 h-12 text-[#FF6B00] mx-auto mb-2 animate-pulse" />
                         <span className="text-gray-300 text-xs font-medium">Avg. Resolution Time</span>
                     </div>
                 </div>
            </div>

        </div>
      </div>
    </div>
  );
}
