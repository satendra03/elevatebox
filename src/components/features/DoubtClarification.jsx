import React from "react";
import { Users, Clock } from "lucide-react";

export function DoubtClarification() {
  return (
    <div className="py-16 bg-linear-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl text-[#1a1a1a] mb-4">
            Get Your{" "}
            <span className="relative inline-block">
              Doubts Clarified
              <svg
                className="absolute w-full h-2 -bottom-1 left-0 text-[#8B5CF6]"
                viewBox="0 0 200 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            Faster than in Offline Classes
          </h2>
          <p className="text-gray-600">
            Our highly motivated team of experts are ready to help you with your
            doubts from{" "}
            <span className="font-bold text-gray-900">9AM - 9PM Everyday</span>
          </p>
        </div>

        <div className="mx-auto flex flex-col gap-5">
          {/* Mentors Card */}
          <div className="rounded-2xl p-6 md:p-8 h-auto md:h-52 shadow-sm border flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group hover:shadow-md transition-all">
            <img
              src="/images/doubt/1.avif"
              alt="doubt"
              className="h-40 md:h-full w-full md:w-auto object-contain"
            />
            <div className="flex flex-col text-center md:text-left relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                1500+ Mentors to Resolve Your Doubts
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Including Subject Matter Experts, IITians, Teaching Assistants,
                NxtWave Alumni, etc.
              </p>
              <button className="px-6 w-fit py-2 bg-[#8B5CF6] text-white text-sm font-bold rounded-lg hover:bg-[#7c4df0] transition-colors shadow-lg shadow-purple-200">
                Book a free Demo
              </button>
            </div>
          </div>

          <div className="bg-[#0b0f19] rounded-2xl p-6 md:p-8 h-auto md:h-52 shadow-sm border flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"></div>
            <div className="absolute left-10 bottom-0 w-24 h-24 bg-purple-500/20 blur-3xl rounded-full"></div>

            <div className="flex-1 relative z-10 text-center md:text-left">
              <h3 className="text-3xl  text-[#FF6B00] mb-1">1000+ Doubts</h3>
              <p className="text-white text-lg mb-2">are resolved within</p>
              <p className="text-white text-2xl border-b-2 border-white/20 inline-block pb-1">
                15 minutes Everyday !
              </p>
            </div>

            <img
              src="/images/doubt/2.avif"
              alt="doubt"
              className="h-40 md:h-full w-full md:w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
