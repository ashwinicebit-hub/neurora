export const siteConfig = {
  brandName: "NEURORA",
  fullName: "NEURORA – School of Artificial Intelligence",
  tagline: "Learn Intelligence. Build the Future.",
  alternativeTaglines: [
    "Master AI. Transform Your Career.",
    "From Curiosity to AI Expertise.",
    "Learn Today. Create Tomorrow.",
    "Your Future Starts With Artificial Intelligence.",
  ],
  description:
    "NEURORA is a modern Artificial Intelligence coaching and training institute offering practical, mentor-led programs in Generative AI, Machine Learning, Prompt Engineering, Python, and AI Automation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://neurora.example.com",
  locationConfig: {
    city: "Bengaluru",
    region: "Karnataka",
    country: "India",
    serviceArea: "Bengaluru & Online Across India",
  },
  keywords: [
    "AI courses",
    "Artificial Intelligence training institute",
    "Generative AI courses",
    "Prompt engineering course",
    "Machine learning training",
    "AI automation course",
    "AI classes for beginners",
    "AI certification training",
    "Python for AI",
    "AI training institute",
  ],
} as const;
