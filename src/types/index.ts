export type SkillLevel =
  | "Beginner"
  | "Beginner to Intermediate"
  | "Intermediate";

export type CourseCategory =
  | "Foundations"
  | "Generative AI"
  | "Engineering & Automation"
  | "Data & Business";

export interface CourseModule {
  week: string;
  title: string;
  topics: string[];
}

export interface Course {
  slug: string;
  title: string;
  category: CourseCategory;
  duration: string;
  level: SkillLevel;
  shortDescription: string;
  fullDescription: string;
  outcomes: string[];
  toolsCovered: string[];
  idealFor: string[];
  syllabus: CourseModule[];
  iconName:
    | "cpu"
    | "sparkles"
    | "terminal"
    | "network"
    | "workflow"
    | "code"
    | "barChart"
    | "briefcase";
  featured?: boolean;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export interface SampleProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  skillsLearned: string[];
  tools: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  course: string;
  role: string;
  quote: string;
  isDemo: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CareerPath {
  title: string;
  focus: string;
  preparation: string;
}

export interface EnquiryFormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  courseInterestedIn: string;
  qualification: string;
  learningMode: "Online" | "Offline";
  message?: string;
  website?: string; // Honeypot field for spam protection
}

export interface EnquiryResponse {
  success: boolean;
  referenceId?: string;
  message: string;
  isMock: boolean;
}
