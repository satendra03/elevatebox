import React, { useState } from "react";
import { Check, Plus, Lock, ExternalLink } from "lucide-react";
import { pricingFeatures } from "../../data/courseData";

export function PricingSection() {
  const [activePlan, setActivePlan] = useState("postpaid"); // 'postpaid' or 'prepaid'

  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-8 text-center md:text-left">
          Your Success is our Success
        </h2>

        <div className="flex items-center gap-2 mb-8">
          <span className="text-2xl">👉</span>
          <h3 className="text-xl font-bold text-gray-800">
            Choose your Payment Plan
          </h3>
        </div>

        {/* Plan Toggles */}
        <div className="flex gap-2 mb-12 bg-gray-200 rounded p-2 w-fit">
          <button
            onClick={() => setActivePlan("postpaid")}
            className={`px-8 py-2 rounded-md font-medium transition-all  ${
              activePlan === "postpaid"
                ? "bg-white border-gray-200 text-[#1a1a1a] ring-2 ring-gray-200"
                : " text-gray-500"
            }`}
          >
            Post-paid
          </button>
          <button
            onClick={() => setActivePlan("prepaid")}
            className={`px-8 py-2 rounded-md font-medium transition-all  ${
              activePlan === "prepaid"
                ? "bg-white border-gray-200 text-[#1a1a1a] ring-2 ring-gray-200"
                : " text-gray-500"
            }`}
          >
            Pre-paid
          </button>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 shadow-sm relative">
          {activePlan == "postpaid" && (
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-12">
              What's included ?
            </h3>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {activePlan == "postpaid" &&
              pricingFeatures.map((feature) => (
                <div key={feature.id} className="flex gap-4 items-start">
                  <div
                    className={`shrink-0 w-10 h-10 rounded-full ${feature.bgColor} flex items-center justify-center`}
                  >
                    <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-700 leading-tight">
                      {feature.title}
                    </h4>

                    {feature.subItems && (
                      <div className="space-y-4 pt-2">
                        {feature.subItems.map((item, idx) => (
                          <div
                            key={idx}
                            className=" p-3 flex items-start gap-3 w-full max-w-xs"
                          >
                            {typeof item.icon === "string" ? (
                              <img
                                src={item.icon}
                                alt={item.label}
                                className="w-6 h-6 object-contain"
                              />
                            ) : (
                              <div className="w-6 h-6 bg-blue-100 rounded-full"></div>
                            )}
                            <div>
                              <p className="text-sm text-gray-700">
                                {item.label}
                              </p>
                              {item.badge && (
                                <p className="text-[10px] text-orange-600 flex items-center gap-1 mt-1 font-medium bg-orange-50 p-1 rounded">
                                  <Lock className="w-3 h-3" /> {item.badge}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {feature.list && (
                      <ul className="space-y-1.5 text-sm text-gray-600 list-disc pl-4 marker:text-gray-400">
                        {feature.list.map((li, idx) => (
                          <li key={idx}>{li}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
          </div>

          {/* Pricing Section at Bottom */}
          <div
            className={`${activePlan === "postpaid" ? "mt-16 pt-12 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8" : ""}`}
          >
            <div className="flex-1 text-center md:text-right">
              {activePlan === "postpaid" && (
                <div className="flex main flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="pirce-sum flex flex-col sm:flex-row items-center justify-between gap-5 w-full lg:w-auto">
                    <div className="felx flex-col">
                      <p className="text-xl text-gray-500 flex items-start relative">
                        ₹75,000/-
                        <span className="absolute w-1/3 h-[2px] rotate-10 top-3 bg-red-500"></span>
                      </p>
                      <p className="flex flex-col items-start">
                        <span className="text-3xl font-semibold text-[#1E3A8A]">
                          ₹49,000/-
                        </span>
                        <span className="text-sm text-gray-500">
                          Non-refundable Upfront Fee
                        </span>
                      </p>
                    </div>
                    <span className="text-4xl font-semibold text-[#1E3A8A]">
                      +
                    </span>
                    <p className="flex flex-col items-start">
                      <span className="text-3xl font-semibold text-[#1E3A8A]">
                        12% of Anual CTC
                      </span>
                      <span className="text-sm text-gray-500">Monthly</span>
                    </p>
                  </div>
                  <div className="additional-info relative bg-white border border-blue-100 rounded-xl p-6 shadow-sm max-w-sm mt-4 md:mt-0 overflow-hidden">
                    {/* Orange Ribbon */}
                    <div className="absolute top-4 -left-2 bg-[#ea580c] text-white px-4 py-1 pr-6 font-bold text-sm shadow-md after:content-[''] after:absolute after:top-0 after:right-[-10px] after:border-t-14 after:border-l-10 after:border-b-14 after:border-transparent after:border-l-[#ea580c]">
                      Additional Scholarships Up To
                    </div>

                    <div className="flex items-center justify-between gap-4 mt-8">
                      <div className="flex flex-col text-start">
                        <div className="text-2xl font-bold text-[#ea580c] mb-2">
                          ₹16,000/-
                        </div>
                        <a
                          href="#"
                          className="flex items-center text-[#4f46e5] text-sm font-medium hover:underline gap-1"
                        >
                          Book a Free Demo to know more.
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div className="w-20 h-20 relative">
                        <img
                          src="/images/price/money.avif"
                          alt="Scholarship"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePlan === "prepaid" && (
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="text-start font-semibold text-3xl text-[#1E3A8A]">
                    What's <br /> included ?
                  </div>
                  <div className="text-start text-[#1E3A8A] w-full lg:w-1/2">
                    <p className="text-2xl font-semibold">
                      Everything in Postpaid
                    </p>
                    <p className="text-2xl font-semibold">+</p>
                    <p className=" text-gray-500">
                      After you complete the course, if you don't get a job, the
                      amount paid will be refunded with a deduction ({" "}
                      <span className="text-[#1E3A8A]">
                        {" "}
                        Terms and Conditions Apply{" "}
                      </span>
                      ).
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-between">
                    <p className="text-xl text-gray-500 flex items-start relative">
                      ₹1,50,000/-
                      <span className="absolute w-full h-[2px] rotate-10 top-3 bg-red-500"></span>
                    </p>
                    <p className="flex flex-col items-start">
                      <span className="text-3xl font-semibold text-[#1E3A8A]">
                        ₹90,000/-
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4">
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
