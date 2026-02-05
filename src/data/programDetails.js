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
    icon: Hourglass,
    iconColor: "text-blue-400",
    badge: null,
  },
  {
    id: 2,
    title: "Eligibility",
    description:
      "B. Tech (all branches), BSc, B.Com, BBA, etc. No CGPA cut-off",
    icon: FileText,
    iconColor: "text-purple-400",
    badge: null,
  },
  {
    id: 3,
    title: "Online",
    description: "3 Hours Classes and 3 Hours Labs Every Day",
    icon: MonitorPlay,
    iconColor: "text-orange-400",
    badge: null,
  },
  {
    id: 4,
    title: "Support",
    description:
      "Dedicated Success Coach and Live Sessions with course mentors",
    icon: MessageSquare,
    iconColor: "text-pink-400",
    badge: { text: "NEW", color: "bg-[#FF6B00]" },
    secondaryBadge: { text: "LIVE", color: "bg-purple-500" },
  },
];

export const upgradesData = [
  {
    id: 1,
    title: "Live Sessions (Monday to Friday)",
    description:
      "To learn coding best practices, get interview tips, discuss doubts and more from experts.",
    icon: MonitorPlay,
    color: "bg-purple-100 text-purple-600",
    badge: "LIVE",
  },
  {
    id: 2,
    title: "Dedicated Success Coach for Every Student",
    description: "To guide you and ensure a smooth learning journey",
    icon: Users,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 3,
    title: "Placement Success Manager",
    description:
      "To give feedback on your interview performance and boost your confidence",
    icon: Target,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 4,
    title: "Mega Offline Placement Drives",
    description: "Once in every 3 months",
    icon: Megaphone,
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 5,
    title: "AI-Powered Mock Interviews",
    description:
      "Practice with realistic mock interviews and get tailored feedback immediately",
    icon: Bot,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    id: 6,
    title: "Masterclasses by Industry Experts",
    description:
      "To keep you updated with the latest trends and industry-aligned",
    icon: Presentation,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 7,
    title: "Mentorship from Successful Seniors",
    description:
      "Alumni from 2000+ companies to make your placement preparation flawless",
    icon: GraduationCap,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 8,
    title: "Effortless Revision with NxtBytes",
    description:
      "Where you master key concepts through engaging reels and quizzes",
    icon: Smartphone,
    color: "bg-teal-100 text-teal-600",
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
    icon: Award,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Shareable, Credible and Official",
    description:
      "Add it to your LinkedIn, share it on Twitter & WhatsApp, or via Email. Make your profile stand out everywhere.",
    icon: Share2,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Let companies compete for you",
    description:
      "IRC certifies your industry readiness and gets you placed with higher salaries.",
    icon: Search,
    color: "bg-blue-100 text-blue-600",
  },
];
