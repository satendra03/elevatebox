import React from "react";
import { hiringCompanies } from "../../data/courseData";
import { Marquee } from "../ui/marquee";

export function HiringPartners() {
  return (
    <div className="py-16 bg-white text-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl text-[#1a1a1a] mb-12">
          2000+ Companies <br />
          <span className="relative inline-block pb-1">
            Hired NxtWave Learners
            <svg
              className="absolute bottom-0 left-0 w-full h-2 text-[#8B5CF6]"
              viewBox="0 0 200 9"
              fill="none"
            >
              <path
                d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <div className="relative flex flex-col items-center justify-center overflow-hidden">
            {hiringCompanies.map((logo, index) => (
          <Marquee key={index} className="[--duration:20s]">
              <img
                
                src={logo}
                alt="Company Logo"
                className="h-7 w-auto object-contain"
              />
          </Marquee>
            ))}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-white"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-white"></div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 pt-4">
            <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span>{" "}
            Batch starts today
          </div>
          <div className="flex items-center gap-4">
            <button className="px-8 py-2.5 bg-[#8B5CF6] text-white font-bold rounded-lg hover:bg-[#7c4df0] transition-colors mr-4">
              Book a free Demo
            </button>
            <button className="px-8 py-2.5 text-[#8B5CF6] font-bold hover:underline">
              View All Companies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
