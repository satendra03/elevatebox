import React, { useState } from 'react';

export function BookingForm() {
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        qualification: '',
        state: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md relative z-10 border border-gray-100">
            <h2 className="text-xl md:text-2xl text-gray-900 mb-6 leading-tight">
                Book a Live Demo <br />
                <span className="text-gray-900">For </span>
                <span className="relative">Free
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#8B5CF6]" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <path d="M2.00025 6.99997C61.4116 2.05949 133.435 -0.671068 198.001 2.49997" stroke="currentColor" strokeWidth="10" strokeLinecap="round"/>
                    </svg>
                </span>
                <span> !</span>
            </h2>

            <form className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Enter Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4B3DE3] focus:ring-2 focus:ring-[#4B3DE3]/20 outline-none transition-all text-sm placeholder:text-gray-400"
                    />
                </div>

                <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number (WhatsApp Number)</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 text-sm">IN 🇮🇳 +91</span>
                        </div>
                        <input
                            type="tel"
                            name="mobile"
                            id="mobile"
                            placeholder="Enter Mobile Number"
                            value={formData.mobile}
                            onChange={handleChange}
                            className="w-full pl-24 px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4B3DE3] focus:ring-2 focus:ring-[#4B3DE3]/20 outline-none transition-all text-sm placeholder:text-gray-400"
                        />
                    </div>
                </div>

                 <div className="text-xs text-gray-500">
                    We assure you that we practice a strict 'NO-SPAM' policy
                </div>

                <div>
                    <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-1">Highest Qualification</label>
                    <select
                        name="qualification"
                        id="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4B3DE3] focus:ring-2 focus:ring-[#4B3DE3]/20 outline-none transition-all text-sm text-gray-700 bg-white"
                    >
                        <option value="" disabled>Select Highest Qualification</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="M.Tech">M.Tech</option>
                        <option value="Degree">Degree</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">Native State</label>
                     <select
                        name="state"
                        id="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#4B3DE3] focus:ring-2 focus:ring-[#4B3DE3]/20 outline-none transition-all text-sm text-gray-700 bg-white"
                    >
                        <option value="" disabled>Enter your State</option>
                        <option value="Andhra Pradesh">Andhra Pradesh</option>
                        <option value="Telangana">Telangana</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="text-xs text-gray-500 mt-4 leading-relaxed">
                    By proceeding further, I agree to the <a href="#" className="text-[#4B3DE3] font-semibold hover:underline">Terms & Conditions</a> and <a href="#" className="text-[#4B3DE3] font-semibold hover:underline">Privacy Policy</a> of NxtWave
                </div>

                <button type="submit" className="w-full bg-[#4B3DE3] text-white font-bold py-3.5 rounded-lg hover:bg-[#3d31b8] active:scale-[0.98] transition-all shadow-lg hover:shadow-[#4B3DE3]/25 mt-2">
                    Book My Demo
                </button>
            </form>
        </div>
    );
}
