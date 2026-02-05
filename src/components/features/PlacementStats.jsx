import React from "react";
import { studentPlacements } from "../../data/courseData";
import { Marquee } from "../ui/marquee";
import { cn } from "@/lib/utils";

export function PlacementStats() {
  return (
    <div className="py-16 bg-[#F1F5F9] overflow-hidden relative">
      {/* Background decoration lines */}
      <div className="absolute left-0 top-0 w-full h-full opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        {/* Left Stats Panel */}
        <div className="lg:w-1/3 space-y-8">
          <h2 className="text-3xl md:text-4xl text-[#1a1a1a] leading-tight">
            Trusted by <span className="text-[#3b82f6]">Thousands</span> to{" "}
            <br />
            Become IT{" "}
            <span className="relative inline-block pb-1">
              Professionals
              <svg
                className="absolute w-full h-2 bottom-0 left-0 text-[#8B5CF6]"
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

          <div className="space-y-4">
            <div className="bg-blue-50/50 p-4 border-blue-100 flex items-center gap-4">
              <img
                src="/images/stats/company-icon.png"
                alt="company"
                className="w-10 h-10"
              />
              <div>
                <h4 className="text-blue-600 font-bold text-lg">
                  2000+ Companies
                </h4>
                <p className="text-sm text-gray-600">Hired NxtWave Learners</p>
              </div>
            </div>

            <div className="p-4 flex items-center gap-4">
              <img
                src="/images/stats/package-icon.png"
                alt="package"
                className="w-10 h-10"
              />
              <div>
                <h4 className="text-[#4B3DE3] font-bold text-lg">₹38 LPA</h4>
                <p className="text-sm text-gray-600">Highest package</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 pt-4">
            <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span>{" "}
            Batch starts today
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="px-8 py-3 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-md hover:bg-[#7c4df0] transition-colors">
              {" "}
              Enroll Now{" "}
            </button>
            <button className="px-8 py-3 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#F3E8FF] transition-colors">
              {" "}
              Book a Free Demo{" "}
            </button>
          </div>
        </div>

        {/* Right Student Grid */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:20s]">
            {studentPlacements.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:20s]">
            {studentPlacements.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </Marquee>
          <Marquee pauseOnHover className="[--duration:20s]">
            {studentPlacements.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:20s]">
            {studentPlacements.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </Marquee>
          <div className="from-[#F1F5F9] pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r"></div>
          <div className="from-[#F1F5F9] pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l"></div>
        </div>
      </div>
    </div>
  );
}

const ReviewCard = ({ name, image, role, company }) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/10 bg-gray-950/10 hover:bg-gray-950/10",
        "dark:border-gray-50/10 dark:bg-gray-50/10 dark:hover:bg-gray-50/10",
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img
          className="rounded-full"
          width="32"
          height="32"
          alt=""
          src={image}
        />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{role}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{company}</blockquote>
    </figure>
  );
};
