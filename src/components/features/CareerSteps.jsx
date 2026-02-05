import React from "react";
import {
  Clock,
  Monitor,
  Box,
  BookOpen,
  CheckCircle2,
  Users,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
const tech = [
  { name: "HTML", img: "/images/career-steps/html.png" },
  { name: "CSS", img: "/images/career-steps/css.png" },
  { name: "Python", img: "/images/career-steps/python.png" },
  { name: "SQL", img: "/images/career-steps/sql.png" },
];
const images = [
  "/images/career-steps/1.avif",
  "/images/career-steps/2.avif",
  "/images/career-steps/3.avif",
];
const addons = [
  { name: "Aptitude Training", img: "/images/career-steps/3rdstep/1.png" },
  { name: "Soft Skills Training", img: "/images/career-steps/3rdstep/2.png" },
  { name: "Resume Preparation", img: "/images/career-steps/3rdstep/3.png" },
  {
    name: "AI-Powered Mock Interviews",
    img: "/images/career-steps/3rdstep/4.png",
  },
  {
    name: "Mock Interviews by Tech and HR Panels",
    img: "/images/career-steps/3rdstep/5.png",
  },
  { name: "Scheduling Interviews", img: "/images/career-steps/3rdstep/6.png" },
  {
    name: "Access to 300+ Senior Interview Experiences",
    img: "/images/career-steps/3rdstep/7.png",
  },
  {
    name: "Access to Placement Portal",
    img: "/images/career-steps/3rdstep/8.png",
  },
  {
    name: "Mega Offline Placement Drives",
    img: "/images/career-steps/3rdstep/9.png",
  },
  {
    name: "Negotiation with companies for higher salaries",
    img: "/images/career-steps/3rdstep/10.png",
  },
];

export function CareerSteps() {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ">
          {/* Left Side - Sticky Header */}
          <div className="lg:col-span-4 relative w-full">
            <div className="relative md:sticky flex flex-col items-center justify-center top-0 md:top-24 space-y-8 ">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-[1.2]">
                Get Ready for Your <br />
                IT Career in{" "}
                <span className="text-[#3b82f6]">
                  3 Steps
                  <svg
                    className="relative left-52 w-36 h-2 text-[#8B5CF6] hidden md:block"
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

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full animate-pulse"></span>{" "}
                Batch starts today
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-4 py-3 bg-[#8B5CF6] text-white font-bold rounded-lg shadow-lg hover:bg-[#7c4df0] transition-colors w-full sm:w-auto">
                  Enroll Now
                </button>
                <button className="px-4 py-3 bg-white text-[#8B5CF6] border border-[#8B5CF6] font-bold rounded-lg hover:bg-[#8B5CF6]/5 transition-colors w-full sm:w-auto">
                  Book a Free Demo
                </button>
              </div>
              {/* <div className="h-16 w-full border-b"></div> */}
            </div>
          </div>

          {/* Right Side - Scrollable Steps */}
          <div className="lg:col-span-8 flex flex-col gap-16 relative">
            {/* Vertical Line connecting steps */}
            <div className="absolute left-[19px] top-4 bottom-0 w-0.5 bg-gray-200 hidden md:block"></div>

            {/* Step 1 */}
            <div className="relative pl-0 md:pl-12">
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1e293b] text-white font-bold items-center justify-center text-lg z-10 hidden md:flex">
                1
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl text-[#1a1a1a] flex items-center gap-3">
                  <span className="md:hidden w-8 h-8 rounded-full bg-[#1e293b] text-white flex items-center justify-center text-sm">
                    1
                  </span>
                  Fundamentals
                </h3>
                <div className="bg-white flex flex-col md:flex-row gap-8">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Clock className="w-4 h-4" /> 2 Months
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Monitor className="w-4 h-4" /> 3 Hours Classes and 3
                      Hours Labs per day
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <BookOpen className="w-4 h-4" /> Courses Include
                    </div>
                    <div className="flex gap-4">
                      {tech.map((tech, index) => (
                        <div
                          key={index}
                          className="border p-3 flex flex-col justify-center items-center rounded"
                        >
                          <img
                            src={tech.img}
                            alt={tech.name}
                            className="w-8 h-8"
                          />
                          <p>{tech.name}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <BookOpen className="w-4 h-4" /> Fundamental Exam
                    </div>
                    <div className="flex items-center gap-2 text-[#4B3DE3] text-sm cursor-pointer hover:underline mt-2">
                      View Curriculum
                    </div>
                    {/* mini testimonila */}
                    <div className="max-w-md">
                      <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={10}
                        slidesPerView={1}
                        autoplay={{ delay: 2000, disableOnInteraction: false }}
                        pagination={{
                          clickable: true,
                          el: ".career-steps-swiper-pagination",
                        }}
                        className="pb-0!"
                      >
                        {images.map((image, index) => (
                          <SwiperSlide
                            key={index}
                            className="pb-2 pl-1 pt-1 pr-1"
                          >
                            <img src={image} alt={index} />
                          </SwiperSlide>
                        ))}
                      </Swiper>

                      {/* Custom Pagination Container */}
                      <div className="career-steps-swiper-pagination flex gap-1.5 mt-6 ml-4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative pl-0 md:pl-12">
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1e293b] text-white font-bold hidden md:flex items-center justify-center text-lg z-10">
                2
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                  <span className="md:hidden w-8 h-8 rounded-full bg-[#1e293b] text-white flex items-center justify-center text-sm">
                    2
                  </span>
                  Choose your Job Track
                </h3>
                <h4>
                  Based on your Fundamentals exam score, we'll also recommend
                  you a suitable Job Track.
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Option 1: MERN Full Stack */}
                  <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col h-full w-full">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-bold rounded-full mb-4 w-fit">
                      OPTION 1
                    </span>
                    <h4 className="text-xl font-bold text-[#1a1a1a] mb-4 group-hover:text-[#4B3DE3] transition-colors">
                      MERN Full Stack
                    </h4>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" /> Duration:{" "}
                        <span className="text-gray-900 font-medium">
                          6 Months
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-gray-500">
                        <Box className="w-4 h-4 mt-1" />
                        <div>
                          Fresher Salaries :{" "}
                          <span className="text-gray-900 font-medium">
                            3 LPA - 12 LPA
                          </span>
                          <div className="text-xs">In India</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-gray-400" />{" "}
                        <span className="text-gray-900 font-medium">
                          Real-time project
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-6">
                      <div className="flex flex-col items-center">
                        <img
                          src="https://cdn.iconscout.com/icon/free/png-256/free-mongodb-3629020-3030245.png"
                          alt="MongoDB"
                          className="w-6 h-6 object-contain mb-1"
                        />
                        <span className="text-[10px] text-gray-500">
                          MongoDB
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold leading-none mb-1">
                          ex
                        </span>
                        <span className="text-[10px] text-gray-500">
                          Express JS
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <img
                          src="https://cdn.iconscout.com/icon/free/png-256/free-react-1-282599.png"
                          alt="React"
                          className="w-6 h-6 object-contain mb-1"
                        />
                        <span className="text-[10px] text-gray-500">
                          React JS
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <img
                          src="https://cdn.iconscout.com/icon/free/png-256/free-node-js-1174925.png"
                          alt="Node"
                          className="w-6 h-6 object-contain mb-1"
                        />
                        <span className="text-[10px] text-gray-500">
                          Node JS
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[#4B3DE3] text-sm font-bold cursor-pointer hover:underline mb-6">
                      View Curriculum{" "}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex items-center justify-center gap-2 text-green-600 font-medium text-sm">
                        <CheckCircle2 className="w-5 h-5" /> Seats Available
                      </div>
                    </div>
                  </div>

                  {/* Option 2: Java Full Stack */}
                  <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col h-full">
                    <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-[10px] font-bold rounded-full mb-4 w-fit">
                      OPTION 2
                    </span>
                    <h4 className="text-xl font-bold text-[#1a1a1a] mb-4 group-hover:text-[#4B3DE3] transition-colors">
                      Java Full Stack
                    </h4>
                    <div className="space-y-3 mb-6 grow">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" /> Duration:{" "}
                        <span className="text-gray-900 font-medium">
                          6 Months
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-gray-500">
                        <Box className="w-4 h-4 mt-1" />
                        <div>
                          Fresher Salaries :{" "}
                          <span className="text-gray-900 font-medium">
                            3 LPA - 12 LPA
                          </span>
                          <div className="text-xs">In India</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-gray-400" />{" "}
                        <span className="text-gray-900 font-medium">
                          Real-time project
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-6">
                      <div className="flex flex-col items-center">
                        <img
                          src="https://cdn.iconscout.com/icon/free/png-256/free-react-1-282599.png"
                          alt="React"
                          className="w-6 h-6 object-contain mb-1"
                        />
                        <span className="text-[10px] text-gray-500">
                          React JS
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <img
                          src="https://cdn.iconscout.com/icon/free/png-256/free-java-60-1174953.png"
                          alt="Java"
                          className="w-6 h-6 object-contain mb-1"
                        />
                        <span className="text-[10px] text-gray-500">Java</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1 font-bold text-green-600 mb-1">
                          <span className="text-xl leading-none">S</span> spring
                        </div>
                        <span className="text-[10px] text-gray-500">
                          Spring
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[#4B3DE3] text-sm font-bold cursor-pointer hover:underline mb-6">
                      View Curriculum{" "}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex items-center justify-center gap-2 text-green-600 font-medium text-sm">
                        <CheckCircle2 className="w-5 h-5" /> Seats Available
                      </div>
                    </div>
                  </div>

                  {/* Option 3: QA/Automation Testing */}
                  <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col h-full">
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-600 text-[10px] font-bold rounded-full mb-4 w-fit">
                      OPTION 3
                    </span>
                    <h4 className="text-xl font-bold text-[#1a1a1a] mb-4 group-hover:text-[#4B3DE3] transition-colors">
                      QA/Automation Testing
                    </h4>
                    <div className="space-y-3 mb-6 grow">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" /> Duration:{" "}
                        <span className="text-gray-900 font-medium">
                          3 Months
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-gray-500">
                        <Box className="w-4 h-4 mt-1" />
                        <div>
                          Fresher Salaries :{" "}
                          <span className="text-gray-900 font-medium">
                            2 LPA - 7 LPA
                          </span>
                          <div className="text-xs">In India</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-gray-400" />{" "}
                        <span className="text-gray-900 font-medium">
                          Real-time project
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-6">
                      <div className="flex items-center gap-2">
                        <div className="bg-green-600 text-white font-bold p-1 rounded text-xs">
                          Se
                        </div>
                        <span className="text-green-600 font-medium text-lg">
                          Selenium
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[#4B3DE3] text-sm font-bold cursor-pointer hover:underline mb-6">
                      View Curriculum{" "}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex items-start justify-center gap-2 text-orange-500 font-medium text-xs text-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            width="18"
                            height="11"
                            x="3"
                            y="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        Seats filled. Next batch starts on 01 Jul 2026
                      </div>
                    </div>
                  </div>

                  {/* Option 4: Data Analytics */}
                  <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col h-full">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-[10px] font-bold rounded-full mb-4 w-fit">
                      OPTION 4
                    </span>
                    <h4 className="text-xl font-bold text-[#1a1a1a] mb-4 group-hover:text-[#4B3DE3] transition-colors">
                      Data Analytics
                    </h4>
                    <div className="space-y-3 mb-6 grow">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" /> Duration:{" "}
                        <span className="text-gray-900 font-medium">
                          3 Months
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-gray-500">
                        <Box className="w-4 h-4 mt-1" />
                        <div>
                          Fresher Salaries :{" "}
                          <span className="text-gray-900 font-medium">
                            2 LPA - 7 LPA
                          </span>
                          <div className="text-xs">In India</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-gray-400" />{" "}
                        <span className="text-gray-900 font-medium">
                          Real-time project
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-6">
                      <div className="flex flex-col items-center">
                        <span className="text-yellow-600 font-bold mb-1">
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm4 4h2v6H9V9zm4-2h2v8h-2V7zm4 4h2v4h-2v-4z" />
                          </svg>
                        </span>
                        <span className="text-[10px] text-gray-500">
                          Power BI
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-blue-600 font-bold text-xl mb-1">
                          + + +
                        </span>
                        <span className="text-[10px] text-gray-500">
                          Tableau
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[#4B3DE3] text-sm font-bold cursor-pointer hover:underline mb-6">
                      View Curriculum{" "}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex items-start justify-center gap-2 text-orange-500 font-medium text-xs text-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            width="18"
                            height="11"
                            x="3"
                            y="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        Seats filled. Next batch starts on 01 Jul 2026
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative pl-0 md:pl-12">
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1e293b] text-white font-bold hidden md:flex items-center justify-center text-lg z-10">
                3
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                  <span className="md:hidden w-8 h-8 rounded-full bg-[#1e293b] text-white flex items-center justify-center text-sm">
                    3
                  </span>
                  Placement Assistance for Your Job
                </h3>
                <h4>Up to 16 Months from the date of joining</h4>
                <h4 className="font-semibold">Free Add-ons:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addons.map((addon, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <img
                        src={addon.img}
                        alt={addon.name}
                        className="w-8 h-8"
                      />
                      <p className="text-xs text-gray-500">{addon.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Decorative end cap for timeline */}
          <div className="absolute left-[15px] bottom-0 w-3 h-3 bg-gray-300 rounded-full hidden md:block"></div>
        </div>
      </div>
    </div>
  );
}
