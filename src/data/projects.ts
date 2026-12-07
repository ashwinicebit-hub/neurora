import { SampleProject } from "@/types";

/**
 * Sample training projects demonstrating what students build during guided labs.
 * Labeled as sample training projects rather than completed student achievements.
 */
export const projectsData: SampleProject[] = [
  {
    id: "ai-chatbot",
    number: "01",
    title: "AI Chatbot",
    category: "Conversational AI",
    description:
      "A context-aware domain assistant built with structured system prompts, conversation memory, and fallback handling.",
    skillsLearned: ["System prompt design", "Context management", "API integration"],
    tools: ["LLM API", "TypeScript / Python", "Prompt Templates"],
  },
  {
    id: "ai-content-generator",
    number: "02",
    title: "AI Content Generator",
    category: "Generative Workflows",
    description:
      "A multi-format content pipeline that transforms a single brief into blog drafts, social posts, and structured summaries.",
    skillsLearned: ["Few-shot tone control", "Structured JSON output", "Chained prompts"],
    tools: ["Generative AI", "JSON Schema", "Workflow Chains"],
  },
  {
    id: "smart-document-assistant",
    number: "03",
    title: "Smart Document Assistant",
    category: "RAG & Knowledge Search",
    description:
      "Upload PDFs or study notes and ask natural-language questions with grounded citations back to source passages.",
    skillsLearned: ["Text chunking", "Embeddings & retrieval", "Citation grounding"],
    tools: ["Vector Search", "Python", "RAG Pipeline"],
  },
  {
    id: "automated-business-workflow",
    number: "04",
    title: "Automated Business Workflow",
    category: "AI Automation",
    description:
      "An end-to-end intake pipeline that classifies incoming enquiries, drafts tailored responses, and logs structured records.",
    skillsLearned: ["Webhook triggers", "Tool calling", "Human-in-the-loop checks"],
    tools: ["n8n / Make", "Webhooks", "LLM Classification"],
  },
  {
    id: "ai-research-assistant",
    number: "05",
    title: "AI Research Assistant",
    category: "Agentic Systems",
    description:
      "An automated research helper that gathers topic briefs, synthesizes key findings, and organizes structured comparison tables.",
    skillsLearned: ["Task decomposition", "Multi-step agent loops", "Source verification"],
    tools: ["Agent Patterns", "Search Tools", "Markdown Reports"],
  },
  {
    id: "intelligent-data-dashboard",
    number: "06",
    title: "Intelligent Data Analysis Dashboard",
    category: "Data Science & AI",
    description:
      "An interactive analytics workspace combining clean KPI visualizations with natural-language dataset summaries.",
    skillsLearned: ["Data cleaning", "Exploratory visualization", "Automated insights"],
    tools: ["Pandas", "Plotly", "Python"],
  },
];
