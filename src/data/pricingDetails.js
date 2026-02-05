import {
  Laptop,
  FileText,
  HelpCircle,
  Code2,
  Briefcase as JobIcon,
  CheckCircle2,
  Clock,
  Info,
  MonitorPlay,
  Users,
} from "lucide-react";

export const comparisonData = [
  {
    parameter: "Curriculum",
    intensive: "Designed as per companies' current requirements",
    others: "Not industry-aligned",
  },
  {
    parameter: "Doubts Clarification",
    intensive: "9AM - 9PM Doubt Clarification. 1500+ Mentors to help you.",
    others: "Only 1-2 hours per day",
  },
  {
    parameter: "Trainers",
    intensive:
      "Alumni of IIT & Top MNCs like Amazon, Microsoft. Built world-class products",
    others: "No real world project experience",
  },
  {
    parameter: "Placements Record",
    intensive: "Proven results for every branch, degree, CGPA",
    others: "For only select branches, degrees",
  },
  {
    parameter: "Placements Opportunities",
    intensive: "Unlimited from a pool of 3000+ companies",
    others: "Limited (15-20)",
  },
  {
    parameter: "Institute Recognised by",
    intensive: { type: "logos", content: ["NSDC", "NASSCOM"] },
    others: "No recognition",
  },
  {
    parameter: "Projects",
    intensive: "10+ Real-time Projects that makes your resume strong",
    others: "~1-2 real time projects",
  },
  {
    parameter: "Access to Labs",
    intensive:
      "24x7 Online State-of-the-art Labs. No installation/setup needed.",
    others: "Only 2 hours/day",
  },
  {
    parameter: "AI Mock Interviews",
    intensive: "with NxtMock",
    others: { type: "cross" },
  },
  {
    parameter: "Expert Mock Interviews",
    intensive: "with Dedicated Tech & HR Panels",
    others: { type: "cross" },
  },
  {
    parameter: "Seniors' Interview Experiences",
    intensive: "Access to 300+ Sessions",
    others: { type: "cross" },
  },
];

export const pricingFeatures = [
  {
    id: 1,
    title: "Fundamentals of IT",
    icon: Laptop,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    id: 2,
    title: "Unlimited opportunities from a pool of 3000+ companies",
    icon: FileText,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    id: 3,
    title: "9AM - 9PM Doubt Clarification. 1500+ Mentors to help you.",
    icon: HelpCircle,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    id: 4,
    title: "Multiple Job Tracks",
    icon: Code2,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
    subItems: [
      {
        label: "Java Full Stack",
        icon: "https://upload.wikimedia.org/wikipedia/en/thumb/3/30/Java_programming_language_logo.svg/1200px-Java_programming_language_logo.svg.png",
      },
      {
        label: "MERN Full Stack",
        icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/MERN-logo.png/640px-MERN-logo.png",
      },
      {
        label: "Data Analytics",
        icon: "https://cdn-icons-png.flaticon.com/512/2821/2821637.png",
        badge: "Seats filled. Next batch starts on 01 Jul 2026",
      },
      {
        label: "QA / Automation Testing",
        icon: "https://cdn-icons-png.flaticon.com/512/1005/1005141.png",
        badge: "Seats filled. Next batch starts on 01 Jul 2026",
      },
    ],
  },
  {
    id: 5,
    title: "Placement Support",
    icon: JobIcon,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
    list: [
      "Aptitude Training",
      "Soft Skills Training",
      "Resume Preparation",
      "AI-Powered Mock Interviews",
      "Mock Interviews by Tech and HR Panels",
      "300+ Senior Interview Experiences",
      "Scheduling Interviews",
      "Access to Placement Portal",
      "Mega Offline Placement Drives",
      "Negotiation with companies for higher salaries",
    ],
  },
  {
    id: 6,
    title: "10+ Real-time Projects for strong resume",
    icon: CheckCircle2,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    id: 7,
    title: "24/7 Online Lab Access",
    icon: Clock,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    id: 8,
    title: "NxtWave Intensive is not a Job Guarantee Program.",
    icon: Info,
    iconColor: "text-blue-500 hover:text-blue-600",
    bgColor: "bg-blue-100",
    isDisclaimer: true,
  },
  {
    id: 9,
    title: "3 Hours classes and 3 Hours Labs Everyday",
    icon: MonitorPlay,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    id: 10,
    title: "Trainers: IIT alumni & Top MNCs like Amazon, Microsoft",
    icon: Users,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-100",
  },
];

export const pricingPlans = {
  postpaid: {
    originalPrice: "1,50,000",
    currentPrice: "90,000",
    subtext:
      "After you complete the course, if you don't get a job, the amount paid will be refunded with a deduction (Terms and Conditions Apply).",
  },
  prepaid: {
    originalPrice: "1,20,000",
    currentPrice: "75,000",
    subtext: "Special discount for upfront payment.",
  },
};
