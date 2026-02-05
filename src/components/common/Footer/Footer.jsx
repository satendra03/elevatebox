import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Smartphone,
  Mail,
  Sparkles,
} from "lucide-react";
import { footerData } from "../../../data/footerData";

export function Footer() {
  //   const currentYear = new Date().getFullYear();

  const IconMap = {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube,
  };

  return (
    <footer className="bg-[#0B1221] text-white pt-16 pb-8 border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8 mb-16">
          {/* Column 1: Brand & Reach Us (4 cols) */}
          <div className="md:col-span-4 space-y-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              {/* Using text logo for now to match style */}
              <img
                src="/svg/nxtwave-logo.svg"
                alt="NxtWave Logo"
                className="w-20 brightness-0 invert"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-gray-400 font-semibold uppercase tracking-wider text-sm">
                Reach Us
              </h3>

              <a
                href="https://wa.me/919390111761"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
              >
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                  <Smartphone className="w-3 h-3 text-white fill-current" />
                </div>
                <div className="text-sm">
                  <p>+919390111761</p>
                  <p className="text-xs text-gray-500 group-hover:text-gray-400">
                    (WhatsApp only)
                  </p>
                </div>
              </a>

              <a
                href="mailto:support@nxtwave.tech"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-sm">support@nxtwave.tech</span>
              </a>
            </div>

            <a
              href="#"
              className="inline-block text-sm text-gray-400 hover:text-white border-b border-gray-600 hover:border-white pb-0.5 transition-colors"
            >
              Hey AI, <span className="text-white">learn about us</span>
            </a>

            {/* Social Icons (Moved here for mobile, but usually bottom for desktop) */}
            <div className="flex gap-4 pt-4">
              {footerData.socialLinks.map((social) => {
                const Icon = IconMap[social.name] || Sparkles;
                const colorMap = {
                  Facebook: "hover:text-blue-500",
                  Instagram: "hover:text-pink-500",
                  Twitter: "hover:text-sky-400",
                  Linkedin: "hover:text-blue-700",
                  Youtube: "hover:text-red-600",
                };
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`text-gray-400 transition-colors ${colorMap[social.name]}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (4 cols) */}
          <div className="md:col-span-4">
            <h3 className=" font-bold mb-6">Quick Links</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {footerData.quickLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Payment & Address (4 cols) */}
          <div className="md:col-span-4 space-y-8">
            {/* Payment Methods */}
            <div>
              <h3 className="font-bold mb-6">Payment Methods</h3>
              <div className="flex flex-wrap gap-3">
                {footerData.paymentIcons.map((icon, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded px-2 py-1 h-8 flex items-center justify-center"
                  >
                    <img
                      src={icon}
                      alt="Payment Method"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-3 items-start">
              <div className="shrink-0 mt-1">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                </svg>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {footerData.address.text}
              </p>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-gray-800 pt-8 mb-12">
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-xs text-gray-500 uppercase tracking-wide">
            {footerData.legalLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="hover:text-gray-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Course Tracks SEO Section */}
        <div className="space-y-8 pt-8 border-t border-gray-800/50">
          <h3 className="text-[#3b82f6] font-bold text-sm uppercase tracking-wide">
            Course Tracks
          </h3>

          <div className="space-y-6">
            {footerData.courseTracks.map((track, idx) => (
              <div key={idx}>
                <h4 className="text-sm font-semibold text-gray-300 mb-2">
                  {track.title}
                </h4>
                {track.cities.length > 0 && (
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-gray-500">
                    {track.cities.map((city, cIdx) => (
                      <React.Fragment key={cIdx}>
                        <a
                          href="#"
                          className="hover:text-gray-300 transition-colors"
                        >
                          {city}
                        </a>
                        {cIdx < track.cities.length - 1 && (
                          <span className="text-gray-700">|</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
