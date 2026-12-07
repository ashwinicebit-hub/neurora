export interface NavLink {
  label: string;
  href: string;
}

export const headerNavLinks: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Courses", href: "/#courses" },
  { label: "Why NEURORA", href: "/#why-neurora" },
  { label: "Career", href: "/#career" },
  { label: "Contact", href: "/#contact" },
];

export const footerQuickLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Institute", href: "/about" },
  { label: "All AI Courses", href: "/courses" },
  { label: "Sample Projects", href: "/#projects" },
  { label: "Career Paths", href: "/#career" },
  { label: "Book Free Counselling", href: "/#counselling" },
  { label: "Contact Us", href: "/contact" },
];

export const footerCourseCategories: NavLink[] = [
  { label: "AI Fundamentals", href: "/courses/ai-fundamentals" },
  { label: "Generative AI Mastery", href: "/courses/generative-ai-mastery" },
  { label: "Prompt Engineering", href: "/courses/prompt-engineering-professional" },
  { label: "Machine Learning & Deep Learning", href: "/courses/machine-learning-deep-learning" },
  { label: "AI Automation & Agents", href: "/courses/ai-automation-agents" },
  { label: "Python for AI", href: "/courses/python-for-ai" },
  { label: "Data Science with AI", href: "/courses/data-science-with-ai" },
  { label: "AI for Business", href: "/courses/ai-for-business-entrepreneurs" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];
