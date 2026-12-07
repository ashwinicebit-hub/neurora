import { CareerPath, JourneyStep, WhyChooseItem } from "@/types";

export const whyChooseData: WhyChooseItem[] = [
  {
    number: "01",
    title: "Industry-Relevant Curriculum",
    description:
      "Structured around the tools, workflows, and engineering practices actively used by modern AI teams.",
  },
  {
    number: "02",
    title: "Hands-On Practical Training",
    description:
      "Every concept is paired with live lab sessions so you spend more time building than watching slides.",
  },
  {
    number: "03",
    title: "Real-World Projects",
    description:
      "Develop practical prototypes—from chatbots and RAG assistants to automated business pipelines.",
  },
  {
    number: "04",
    title: "Expert Mentorship",
    description:
      "Learn directly from practitioners who review your code, prompts, and architecture decisions.",
  },
  {
    number: "05",
    title: "Beginner-Friendly Learning",
    description:
      "Clear explanations and progressive pacing designed so both technical and non-technical learners thrive.",
  },
  {
    number: "06",
    title: "Career Guidance",
    description:
      "Receive structured portfolio reviews, GitHub & project presentation coaching, and role-readiness prep.",
  },
  {
    number: "07",
    title: "Small Batch Learning",
    description:
      "Intentionally capped cohorts ensure every student gets individual attention and live doubt resolution.",
  },
  {
    number: "08",
    title: "Updated AI Tools & Technologies",
    description:
      "Our modules are continuously refreshed as foundation models, agent frameworks, and APIs evolve.",
  },
];

export const learningJourneyData: JourneyStep[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Clarity & Direction",
    description:
      "Understand AI fundamentals and identify your learning goals with guidance from an academic counsellor.",
  },
  {
    step: "02",
    title: "Learn",
    subtitle: "Structured Foundations",
    description:
      "Build a strong conceptual and technical foundation through mentor-led, interactive sessions.",
  },
  {
    step: "03",
    title: "Practice",
    subtitle: "Guided Labs",
    description:
      "Work on practical exercises, debugging drills, and real-world scenario challenges every week.",
  },
  {
    step: "04",
    title: "Build",
    subtitle: "Applied Creation",
    description:
      "Create AI-powered applications, automated workflows, and intelligent assistants from scratch.",
  },
  {
    step: "05",
    title: "Grow",
    subtitle: "Portfolio & Readiness",
    description:
      "Develop your project portfolio, refine how you present your work, and prepare for career opportunities.",
  },
];

export const careerPathsData: CareerPath[] = [
  {
    title: "AI Developer",
    focus: "Building LLM-powered web apps, APIs, and intelligent product features.",
    preparation: "API integration labs, structured outputs, and full-stack AI prototypes.",
  },
  {
    title: "Prompt Engineer",
    focus: "Designing reliable prompt architectures, evaluation suites, and AI workflows.",
    preparation: "Systematic prompting patterns, edge-case testing, and prompt libraries.",
  },
  {
    title: "AI Automation Specialist",
    focus: "Connecting models with business tools to automate multi-step operations.",
    preparation: "Webhook pipelines, tool-calling agents, and workflow orchestration.",
  },
  {
    title: "Machine Learning Engineer",
    focus: "Training, evaluating, and deploying predictive and deep learning models.",
    preparation: "Python, Scikit-Learn, PyTorch labs, and model serving capstones.",
  },
  {
    title: "Data Analyst",
    focus: "Extracting insights, building KPI dashboards, and supporting decisions with data.",
    preparation: "SQL, Pandas, exploratory analysis, and AI-assisted reporting.",
  },
  {
    title: "AI Product Associate",
    focus: "Scoping AI features, evaluating model quality, and aligning user needs.",
    preparation: "Use-case framing, feasibility analysis, and cross-functional prototyping.",
  },
  {
    title: "Generative AI Specialist",
    focus: "Implementing RAG systems, multimodal workflows, and custom AI assistants.",
    preparation: "Document assistants, vector search fundamentals, and multimodal labs.",
  },
];
