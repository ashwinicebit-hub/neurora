import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";
import { faqsData } from "@/data/faqs";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { LearningJourneySection } from "@/components/sections/LearningJourneySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CareerSection } from "@/components/sections/CareerSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { LeadFormSection } from "@/components/sections/LeadFormSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.fullName,
    url: siteConfig.url,
    description: siteConfig.description,
    email: contactConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactConfig.addressLine1,
      addressLocality: siteConfig.locationConfig.city,
      addressRegion: siteConfig.locationConfig.region,
      addressCountry: "IN",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

      <HeroSection />
      <StatsSection />
      <AboutSection />
      <CoursesSection />
      <WhyChooseUsSection />
      <LearningJourneySection />
      <ProjectsSection />
      <CareerSection />
      <TestimonialsSection />
      <FAQSection />
      <LeadFormSection />
      <ContactSection />
    </>
  );
}
