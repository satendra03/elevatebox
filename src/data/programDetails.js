import {
  Hourglass,
  FileText,
  MonitorPlay,
  MessageSquare,
  Users,
  Target,
  Megaphone,
  Bot,
  Presentation,
  GraduationCap,
  Smartphone,
  Database,
  Server,
  Code2,
  Terminal,
  CheckCircle2,
  BarChart3,
  Award,
  Share2,
  Search,
} from "lucide-react";

export const highlightData = [
  {
    id: 1,
    title: "Course Duration",
    description: "5-8 months based on the Job Track you choose",
    img: "/images/course-highlights/course-duration-icon.png"
  },
  {
    id: 2,
    title: "Eligibility",
    description:
      "B. Tech (all branches), BSc, B.Com, BBA, etc. No CGPA cut-off",
    img: "/images/course-highlights/eligibility-icon.png"
  },
  {
    id: 3,
    title: "Online",
    description: "3 Hours Classes and 3 Hours Labs Every Day",
    img: "/images/course-highlights/online-icon.png"
  },
  {
    id: 4,
    title: "Support",
    description:
      "Dedicated Success Coach and Live Sessions with course mentors",
    img: "/images/course-highlights/live-sessions-icon-referral.png"
  },
];

export const upgradesData = [
  {
    id: 1,
    title: "Live Sessions (Monday to Friday)",
    description:
      "To learn coding best practices, get interview tips, discuss doubts and more from experts.",
    img: "/images/upgrade/1.png"
  },
  {
    id: 2,
    title: "Dedicated Success Coach for Every Student",
    description: "To guide you and ensure a smooth learning journey",
    img: "/images/upgrade/2.png"
  },
  {
    id: 3,
    title: "Placement Success Manager",
    description:
      "To give feedback on your interview performance and boost your confidence",
    img: "/images/upgrade/3.avif"
  },
  {
    id: 4,
    title: "Mega Offline Placement Drives",
    description: "Once in every 3 months",
    img: "/images/upgrade/4.png",
  },
  {
    id: 5,
    title: "AI-Powered Mock Interviews",
    description:
      "Practice with realistic mock interviews and get tailored feedback immediately",
    img: "/images/upgrade/5.avif",
  },
  {
    id: 6,
    title: "Masterclasses by Industry Experts",
    description:
      "To keep you updated with the latest trends and industry-aligned",
    img: "/images/upgrade/6.avif",
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 7,
    title: "Mentorship from Successful Seniors",
    description:
      "Alumni from 2000+ companies to make your placement preparation flawless",
    img: "/images/upgrade/7.avif",
  },
  {
    id: 8,
    title: "Effortless Revision with NxtBytes",
    description:
      "Where you master key concepts through engaging reels and quizzes",
    img: "/images/upgrade/8.avif",
  },
];

export const careerSteps = [
  {
    id: 1,
    title: "Fundamentals",
    subtitle: "Duration: 2 Months",
    description: "3 Hours Classes and 3 Hours Labs per day",
    includes: ["HTML", "CSS", "Python", "SQL"],
    type: "course",
    content: {
      image:
        "https://assets.ccbp.in/frontend/react-js/nxt-watch-landing-page-img.png", // Placeholder for website mockup
      projectStatus: "75% Completed",
    },
  },
  {
    id: 2,
    title: "Choose your Job Track",
    subtitle:
      "Based on your Fundamentals exam score, we'll also recommend you a suitable Job Track.",
    type: "tracks",
    tracks: [
      {
        id: "t1",
        label: "OPTION 1",
        title: "MERN Full Stack",
        duration: "6 Months",
        salary: "3 LPA - 12 LPA",
        tech: [
          { name: "mongoDB", icon: Database },
          { name: "Express JS", icon: Server },
          { name: "React JS", icon: Code2 },
          { name: "Node JS", icon: Terminal },
        ],
        seats: "Seats Available",
      },
      {
        id: "t2",
        label: "OPTION 2",
        title: "Java Full Stack",
        duration: "6 Months",
        salary: "3 LPA - 12 LPA",
        tech: [
          { name: "React JS", icon: Code2 },
          { name: "Java", icon: Code2 },
          { name: "Spring", icon: Server },
        ],
        seats: "Seats Available",
      },
      {
        id: "t3",
        label: "OPTION 3",
        title: "QA/Automation Testing",
        duration: "3 Months",
        salary: "2 LPA - 7 LPA",
        tech: [{ name: "Selenium", icon: CheckCircle2 }],
      },
      {
        id: "t4",
        label: "OPTION 4",
        title: "Data Analytics",
        duration: "3 Months",
        salary: "2 LPA - 7 LPA",
        tech: [
          { name: "Power BI", icon: BarChart3 },
          { name: "Tableau", icon: BarChart3 },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Placement Assistance for Your Job",
    subtitle: "Up to 16 Months from the date of joining",
    type: "features",
    features: [
      "Aptitude Training",
      "Soft Skills Training",
      "Resume Preparation",
      "AI-Powered Mock Interviews",
      "Mock Interviews by Tech and HR Panels",
      "Scheduling Interviews",
      "Access to 300+ Senior Interview Experiences",
      "Access to Placement Portal",
      "Mega Offline Placement Drives",
      "Negotiation with companies for higher salaries",
    ],
  },
];

export const certFeatures = [
  {
    title: "Industry-Ready Certification (IRC)",
    description:
      "Unlike any academic certificate, for the first time in India, IRC certifies your job readiness.",
    image: "/images/certificate/1.svg",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Shareable, Credible and Official",
    description:
      "Add it to your LinkedIn, share it on Twitter & WhatsApp, or via Email. Make your profile stand out everywhere.",
    image: "/images/certificate/2.svg",
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Let companies compete for you",
    description:
      "IRC certifies your industry readiness and gets you placed with higher salaries.",
    image: "/images/certificate/3.svg",
    color: "bg-blue-100 text-blue-600",
  },
];
