
import React, { useState } from 'react';
import { Check, Plus, Lock } from 'lucide-react';
import { pricingFeatures, pricingPlans } from '../../data/courseData';

export function PricingSection() {
  const [activePlan, setActivePlan] = useState('postpaid'); // 'postpaid' or 'prepaid'

  return (
    <div className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-8 text-center md:text-left">
            Your Success is our Success
        </h2>
        
        <div className="flex items-center gap-2 mb-8">
            <span className="text-2xl">👉</span>
            <h3 className="text-xl font-bold text-gray-800">Choose your Payment Plan</h3>
        </div>

        {/* Plan Toggles */}
        <div className="flex gap-2 mb-12">
            <button 
                onClick={() => setActivePlan('postpaid')}
                className={`px-8 py-2 rounded-md font-medium transition-all shadow-sm border ${
                    activePlan === 'postpaid' 
                    ? 'bg-white border-gray-200 text-[#1a1a1a] ring-1 ring-gray-200' 
                    : 'bg-gray-100 text-gray-500 border-transparent hover:bg-gray-200'
                }`}
            >
                Post-paid
            </button>
            <button 
                onClick={() => setActivePlan('prepaid')}
                className={`px-8 py-2 rounded-md font-medium transition-all shadow-sm border ${
                    activePlan === 'prepaid' 
                    ? 'bg-white border-gray-200 text-[#1a1a1a] ring-1 ring-gray-200' 
                    : 'bg-gray-100 text-gray-500 border-transparent hover:bg-gray-200'
                }`}
            >
                Pre-paid
            </button>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 shadow-sm relative">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-12">What’s included ?</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {pricingFeatures.map((feature) => (
                    <div key={feature.id} className="flex gap-4 items-start">
                        <div className={`shrink-0 w-10 h-10 rounded-full ${feature.bgColor} flex items-center justify-center`}>
                           <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
                        </div>
                        <div className="space-y-3">
                            <h4 className="font-medium text-gray-700 leading-tight">
                                {feature.title}
                            </h4>

                            {feature.subItems && (
                                <div className="space-y-4 pt-2">
                                    {feature.subItems.map((item, idx) => (
                                        <div key={idx} className="bg-white border border-gray-100 rounded-lg p-3 shadow-sm flex items-start gap-3 w-full max-w-xs">
                                            {typeof item.icon === 'string' ? (
                                                <img src={item.icon} alt={item.label} className="w-6 h-6 object-contain" />
                                            ) : (
                                                <div className="w-6 h-6 bg-blue-100 rounded-full"></div>
                                            )}
                                            <div>
                                                <p className="font-bold text-sm text-gray-700">{item.label}</p>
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
            <div className="mt-16 pt-12 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                     <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span> Batch starts today
                </div>

                <div className="flex-1 text-center md:text-right">
                    {activePlan === 'postpaid' && (
                        <div className="space-y-2">
                             <h4 className="text-xl font-bold text-[#4B3DE3] flex items-center justify-end gap-2">
                                Everything in Postpaid <Plus className="w-6 h-6" />
                             </h4>
                             <p className="text-gray-500 text-sm max-w-md ml-auto leading-relaxed">
                                 {pricingPlans.postpaid.subtext}
                             </p>
                             <div className="flex items-baseline justify-end gap-3 pt-2">
                                 <span className="text-xl text-gray-400 line-through decoration-red-500 decoration-1">₹{pricingPlans.postpaid.originalPrice}/-</span>
                                 <span className="text-3xl font-bold text-[#1E3A8A]">₹{pricingPlans.postpaid.currentPrice}/-</span>
                             </div>
                        </div>
                    )}
                    
                    {activePlan === 'prepaid' && (
                         <div className="space-y-2">
                             <h4 className="text-xl font-bold text-[#4B3DE3]">
                                Prepaid Plan
                             </h4>
                             <p className="text-gray-500 text-sm max-w-md ml-auto leading-relaxed">
                                {pricingPlans.prepaid.subtext}
                            </p>
                             <div className="flex items-baseline justify-end gap-3 pt-2">
                                 <span className="text-xl text-gray-400 line-through decoration-red-500 decoration-1">₹{pricingPlans.prepaid.originalPrice}/-</span>
                                 <span className="text-3xl font-bold text-[#1E3A8A]">₹{pricingPlans.prepaid.currentPrice}/-</span>
                             </div>
                        </div>
                    )}
                </div>

            </div>
            
            <div className="flex flex-col md:flex-row justify-end gap-4 mt-8">
                 <button className="px-10 py-3 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-lg hover:bg-[#7c4df0] transition-colors">Enroll Now</button>
                 <button className="px-8 py-3 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#F3E8FF] transition-colors">Book Your Seat for 2000/-</button>
            </div>

        </div>
      </div>
    </div>
  );
}
