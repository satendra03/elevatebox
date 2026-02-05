
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { faqData } from '../../data/courseData';

export function FAQSection() {
  // Get categories from the object keys
  const categories = Object.keys(faqData);
  
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-20 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] mb-12">
            Frequently Asked Questions
        </h2>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
            
            {/* Sidebar Categories */}
            <div className="w-full md:w-64 shrink-0">
                <div className="sticky top-24 space-y-1">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => {
                                setActiveCategory(category);
                                setOpenIndex(null); // Close questions when switching category
                            }}
                            className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-all relative
                                ${activeCategory === category 
                                    ? 'text-[#4B3DE3] bg-purple-50' 
                                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                                }
                            `}
                        >
                            {/* Active Indicator Line */}
                            {activeCategory === category && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#4B3DE3] rounded-r-full"></div>
                            )}
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Questions List */}
            <div className="flex-1 space-y-4">
                {faqData[activeCategory]?.map((item, index) => (
                    <div 
                        key={index}
                        className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md"
                    >
                        <button
                            onClick={() => toggleQuestion(index)}
                            className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
                        >
                            <span className={`font-semibold text-[#334155] text-sm md:text-base leading-relaxed ${openIndex === index ? 'text-[#4B3DE3]' : ''}`}>
                                {item.question}
                            </span>
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-[#4B3DE3] shrink-0 ml-4" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-gray-400 shrink-0 ml-4" />
                            )}
                        </button>
                        
                        {/* Animated Answer Section */}
                        <div 
                            className={`grid transition-all duration-300 ease-in-out ${
                                openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                        >
                            <div className="overflow-hidden">
                                <div className="p-5 md:p-6 pt-0 text-gray-600 text-sm md:text-base leading-relaxed border-t border-gray-50">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Empty State if needed */}
                {(!faqData[activeCategory] || faqData[activeCategory].length === 0) && (
                    <div className="text-center py-10 text-gray-500">
                        No questions available for this category.
                    </div>
                )}
            </div>

        </div>

      </div>
    </div>
  );
}
