import {
  BookOpen,
  HelpCircle,
  Trophy,
  Image,
  Phone,
  Home,
  Info,
  GraduationCap,
  Clock,
  Award,
  Users,
  Video,
} from "lucide-react";

export const NAVIGATION = [
  { name: "Home", path: "/", icon: Home },
  { name: "About Us", path: "/about", icon: Info },
  { name: "Courses", path: "/courses", icon: BookOpen },
  { name: "Ask a Question", path: "/ask", icon: HelpCircle },
  { name: "Quiz & Activities", path: "/quiz", icon: Trophy },
  { name: "Achievements", path: "/achievements", icon: Award },
  { name: "Gallery", path: "/gallery", icon: Image },
  { name: "Contact Us", path: "/contact", icon: Phone },
];

export const COURSES = [
  {
    id: "noorani-qaida",
    title: "Noorani Qaida",
    description:
      "The fundamental course for beginners to learn Arabic alphabets and pronunciation.",
    duration: "3-6 Months",
    type: "One-to-One",
    target: "Beginners (Kids & Adults)",
  },
  {
    id: "quran-reading",
    title: "Qur’an Reading with Tajweed",
    description:
      "Learn to recite the Holy Qur'an with proper Tajweed rules and pronunciation.",
    duration: "6-12 Months",
    type: "One-to-One",
    target: "All Ages",
  },
  {
    id: "hifz",
    title: "Hifz Program",
    description:
      "Complete memorization of the Holy Qur'an with expert guidance.",
    duration: "2-3 Years",
    type: "One-to-One",
    target: "Dedicated Students",
  },
  {
    id: "islamic-studies",
    title: "Islamic Studies for Kids",
    description:
      "Basic Islamic knowledge, Dua, Akhlaq, and Seerah for children.",
    duration: "Ongoing",
    type: "Group / One-to-One",
    target: "Kids (5-12 Years)",
  },
  {
    id: "salah",
    title: "Salah Learning",
    description:
      "Learn how to perform Salah (Prayer) correctly with all prerequisites.",
    duration: "1-2 Months",
    type: "One-to-One",
    target: "New Muslims / Kids",
  },
];

export const FEATURES = [
  {
    title: "One-to-One Classes",
    description:
      "Personalized attention for every student to ensure effective learning.",
    icon: Users,
  },
  {
    title: "Qualified Teachers",
    description:
      "Experienced Male & Female teachers certified in Tajweed and Qira'at.",
    icon: GraduationCap,
  },
  {
    title: "Flexible Schedule",
    description:
      "Choose class timings that suit your schedule, available 24/7.",
    icon: Clock,
  },
  {
    title: "24/7 Support",
    description: "Round the clock support for students and parents.",
    icon: Phone,
  },
];
