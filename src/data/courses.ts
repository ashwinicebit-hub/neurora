import { Course } from "@/types";

export const coursesData: Course[] = [
  {
    slug: "ai-fundamentals",
    title: "AI Fundamentals",
    category: "Foundations",
    duration: "4 Weeks",
    level: "Beginner",
    shortDescription: "Learn AI concepts, applications, and essential tools.",
    fullDescription:
      "Designed for curious learners, students, and professionals taking their first step into Artificial Intelligence. You will build clear mental models of how modern AI works, explore real-world applications across industries, and gain hands-on confidence with essential AI tools without needing prior coding experience.",
    outcomes: [
      "Understand how machine learning, neural networks, and LLMs work conceptually",
      "Use everyday AI tools effectively for research, writing, and productivity",
      "Evaluate AI outputs critically, including limitations, bias, and data privacy",
      "Build a mini no-code AI workflow tailored to your study or work",
    ],
    toolsCovered: ["ChatGPT", "Claude", "Perplexity", "Google AI Studio", "Notion AI"],
    idealFor: [
      "College students from any stream",
      "Non-technical working professionals",
      "Career switchers exploring AI",
    ],
    syllabus: [
      {
        week: "Week 01",
        title: "Demystifying Artificial Intelligence",
        topics: ["History & evolution of AI", "AI vs ML vs Deep Learning vs GenAI", "How models learn from data"],
      },
      {
        week: "Week 02",
        title: "Modern AI Tools & Everyday Productivity",
        topics: ["Working with conversational AI", "AI-assisted research & synthesis", "Visual & audio AI basics"],
      },
      {
        week: "Week 03",
        title: "Structured Prompting & Workflows",
        topics: ["Writing clear instructions", "Context, constraints & formats", "Building repeatable templates"],
      },
      {
        week: "Week 04",
        title: "AI Ethics, Safety & Mini Capstone",
        topics: ["Hallucinations & verification", "Responsible AI usage", "Present a personal AI productivity system"],
      },
    ],
    iconName: "cpu",
    featured: true,
  },
  {
    slug: "generative-ai-mastery",
    title: "Generative AI Mastery",
    category: "Generative AI",
    duration: "6 Weeks",
    level: "Beginner to Intermediate",
    shortDescription: "Learn modern generative AI tools, workflows, and applications.",
    fullDescription:
      "A comprehensive hands-on program focused on text, image, audio, and multimodal Generative AI systems. Learn how modern foundation models work under the hood, master multi-step creative and analytical workflows, and build practical generative AI applications.",
    outcomes: [
      "Design multi-modal workflows across text, image, and document generation",
      "Understand Retrieval-Augmented Generation (RAG) and custom knowledge bases",
      "Connect foundation model APIs into practical web or workflow prototypes",
      "Create a portfolio of 3 sample generative AI projects",
    ],
    toolsCovered: ["OpenAI API", "Anthropic Claude", "Gemini API", "Midjourney / Flux", "LangChain Basics"],
    idealFor: [
      "Creators, marketers & designers",
      "Software & product professionals",
      "Students aiming for GenAI roles",
    ],
    syllabus: [
      {
        week: "Weeks 01–02",
        title: "Foundation Models & Multimodality",
        topics: ["Transformers & tokens simplified", "Text, vision & audio generation", "Model selection & benchmarking"],
      },
      {
        week: "Weeks 03–04",
        title: "Custom Knowledge & RAG Systems",
        topics: ["Embeddings & vector search", "Building a Smart Document Assistant", "Grounding responses in sources"],
      },
      {
        week: "Weeks 05–06",
        title: "GenAI Applications & Capstone",
        topics: ["Working with structured JSON outputs", "Cost & latency optimization", "Sample GenAI application demo"],
      },
    ],
    iconName: "sparkles",
    featured: true,
  },
  {
    slug: "prompt-engineering-professional",
    title: "Prompt Engineering Professional",
    category: "Generative AI",
    duration: "3 Weeks",
    level: "Beginner",
    shortDescription: "Master effective prompting techniques and AI-powered productivity.",
    fullDescription:
      "Move far beyond basic chat prompts. This intensive 3-week course teaches systematic prompt architecture, chain-of-thought reasoning, few-shot structuring, evaluation rubrics, and reusable prompt systems for business, coding, and content operations.",
    outcomes: [
      "Write deterministic, structured prompts using system instructions and schemas",
      "Apply chain-of-thought, role-framing, and few-shot prompting patterns",
      "Design evaluation checklists to test and improve prompt reliability",
      "Build a personal or team prompt library for real-world workflows",
    ],
    toolsCovered: ["ChatGPT", "Claude", "Gemini", "Promptfoo Basics", "Markdown & JSON"],
    idealFor: [
      "Content strategists & analysts",
      "Operations & HR professionals",
      "Developers working with LLM APIs",
    ],
    syllabus: [
      {
        week: "Week 01",
        title: "Prompt Architecture & Mental Models",
        topics: ["Anatomy of high-precision prompts", "Context windows & attention", "Zero-shot vs few-shot patterns"],
      },
      {
        week: "Week 02",
        title: "Reasoning, Extraction & Formatting",
        topics: ["Chain-of-thought & decomposition", "Structured data extraction", "Handling edge cases & refusals"],
      },
      {
        week: "Week 03",
        title: "Testing, Iteration & Prompt Libraries",
        topics: ["Systematic prompt evaluation", "Versioning & documentation", "Capstone prompt system"],
      },
    ],
    iconName: "terminal",
    featured: true,
  },
  {
    slug: "machine-learning-deep-learning",
    title: "Machine Learning & Deep Learning",
    category: "Engineering & Automation",
    duration: "12 Weeks",
    level: "Intermediate",
    shortDescription: "Learn machine learning concepts, model development, and neural networks.",
    fullDescription:
      "Our flagship technical program for aspiring ML engineers. Cover the complete lifecycle from data preprocessing and classical supervised/unsupervised algorithms to deep neural networks, computer vision, and transformer architectures using Python.",
    outcomes: [
      "Train, evaluate, and tune supervised and unsupervised ML models",
      "Build neural networks for tabular, vision, and NLP tasks using PyTorch",
      "Prevent overfitting with proper validation, regularization, and feature engineering",
      "Package and serve trained models through clean inference APIs",
    ],
    toolsCovered: ["Python", "Scikit-Learn", "PyTorch", "NumPy", "Pandas", "FastAPI"],
    idealFor: [
      "CS / Engineering graduates & students",
      "Software developers transitioning to ML",
      "Data analysts ready for predictive modeling",
    ],
    syllabus: [
      {
        week: "Weeks 01–04",
        title: "Classical Machine Learning Foundations",
        topics: ["Regression, classification & clustering", "Feature engineering & pipelines", "Cross-validation & metrics"],
      },
      {
        week: "Weeks 05–08",
        title: "Deep Learning & Neural Architectures",
        topics: ["Backpropagation & optimization", "CNNs for vision tasks", "Transfer learning & fine-tuning"],
      },
      {
        week: "Weeks 09–12",
        title: "Transformers, Deployment & Capstone",
        topics: ["Attention & transformer basics", "Model serving with FastAPI", "End-to-end ML capstone project"],
      },
    ],
    iconName: "network",
    featured: true,
  },
  {
    slug: "ai-automation-agents",
    title: "AI Automation & Agents",
    category: "Engineering & Automation",
    duration: "8 Weeks",
    level: "Intermediate",
    shortDescription: "Build automated workflows and intelligent AI-powered agents.",
    fullDescription:
      "Learn how to connect LLMs with real tools, databases, webhooks, and APIs to automate multi-step business processes. Understand agentic loops, tool calling, memory, human-in-the-loop guardrails, and reliable workflow orchestration.",
    outcomes: [
      "Design automated multi-step pipelines combining triggers, APIs, and LLMs",
      "Implement function/tool calling and structured agent reasoning",
      "Add error handling, retries, and human-in-the-loop approval steps",
      "Deploy an Automated Business Workflow and AI Research Assistant",
    ],
    toolsCovered: ["n8n", "Make", "OpenAI / Gemini Tool Calling", "REST APIs", "Python"],
    idealFor: [
      "Automation specialists & ops leads",
      "Freelancers & indie builders",
      "Developers building AI-enabled products",
    ],
    syllabus: [
      {
        week: "Weeks 01–03",
        title: "API & Workflow Automation Foundations",
        topics: ["Webhooks, JSON & REST APIs", "Visual automation with n8n/Make", "Connecting email, sheets & CRMs"],
      },
      {
        week: "Weeks 04–06",
        title: "AI Agents & Tool Calling",
        topics: ["Agentic patterns & planning", "Function calling & memory", "Guardrails & failure recovery"],
      },
      {
        week: "Weeks 07–08",
        title: "Production Workflows & Capstone",
        topics: ["Logging, monitoring & cost control", "Human-in-the-loop design", "Live agentic workflow demo"],
      },
    ],
    iconName: "workflow",
    featured: true,
  },
  {
    slug: "python-for-ai",
    title: "Python for AI",
    category: "Foundations",
    duration: "6 Weeks",
    level: "Beginner",
    shortDescription: "Learn Python programming with practical AI applications.",
    fullDescription:
      "Start from zero programming knowledge and build a rock-solid Python foundation tailored specifically for AI and data workflows. Every concept is taught through practical exercises rather than abstract textbook drills.",
    outcomes: [
      "Write clean, modular Python scripts using functions, loops, and data structures",
      "Manipulate real datasets using Pandas and NumPy",
      "Call AI model APIs from Python to automate text and data tasks",
      "Build confidence to progress into Machine Learning or AI Automation",
    ],
    toolsCovered: ["Python 3", "VS Code", "Jupyter Notebooks", "Pandas", "NumPy"],
    idealFor: [
      "Beginners with zero coding background",
      "Students preparing for ML & Data Science",
      "Analysts moving beyond spreadsheets",
    ],
    syllabus: [
      {
        week: "Weeks 01–02",
        title: "Core Python Programming",
        topics: ["Variables, control flow & functions", "Lists, dictionaries & files", "Debugging & clean code habits"],
      },
      {
        week: "Weeks 03–04",
        title: "Data Handling with NumPy & Pandas",
        topics: ["Working with CSV & JSON data", "Filtering, grouping & cleaning", "Basic data visualization"],
      },
      {
        week: "Weeks 05–06",
        title: "Python Meets AI APIs",
        topics: ["HTTP requests & virtual environments", "Calling an LLM API in Python", "Mini CLI AI assistant project"],
      },
    ],
    iconName: "code",
    featured: true,
  },
  {
    slug: "data-science-with-ai",
    title: "Data Science with AI",
    category: "Data & Business",
    duration: "10 Weeks",
    level: "Intermediate",
    shortDescription: "Learn data analysis, visualization, and predictive modelling.",
    fullDescription:
      "Combine classical data analysis, SQL, and visualization with modern AI-assisted analytics. Learn how to turn raw messy datasets into clear business insights, interactive dashboards, and predictive models.",
    outcomes: [
      "Clean, query, and analyze structured datasets with Python and SQL",
      "Design clear, decision-ready visualizations and executive dashboards",
      "Apply statistical thinking and predictive modeling to business questions",
      "Use AI copilots responsibly to accelerate exploratory data analysis",
    ],
    toolsCovered: ["Python", "SQL", "Pandas", "Matplotlib / Plotly", "Scikit-Learn"],
    idealFor: [
      "Aspiring Data Analysts & Scientists",
      "Business & finance professionals",
      "Graduates with quantitative interest",
    ],
    syllabus: [
      {
        week: "Weeks 01–03",
        title: "Data Wrangling & SQL",
        topics: ["Exploratory data analysis", "SQL joins & aggregations", "Handling missing & noisy data"],
      },
      {
        week: "Weeks 04–07",
        title: "Statistics & Storytelling with Data",
        topics: ["Distributions & hypothesis testing", "Building KPI dashboards", "Visual design principles"],
      },
      {
        week: "Weeks 08–10",
        title: "Predictive Modelling & AI Analytics",
        topics: ["Forecasting & classification", "AI-assisted insight generation", "Intelligent dashboard capstone"],
      },
    ],
    iconName: "barChart",
    featured: true,
  },
  {
    slug: "ai-for-business-entrepreneurs",
    title: "AI for Business & Entrepreneurs",
    category: "Data & Business",
    duration: "4 Weeks",
    level: "Beginner",
    shortDescription: "Discover how businesses can use AI for productivity and growth.",
    fullDescription:
      "Built for founders, team leads, consultants, and managers who want practical AI leverage without becoming full-time engineers. Identify high-ROI use cases, evaluate build-vs-buy decisions, and implement AI safely across marketing, sales, and operations.",
    outcomes: [
      "Audit your business workflows to spot high-impact AI opportunities",
      "Deploy AI tools across customer support, marketing, and internal ops",
      "Understand AI pricing, vendor evaluation, and data governance basics",
      "Draft an actionable 90-day AI adoption roadmap for your team",
    ],
    toolsCovered: ["ChatGPT Team", "Claude", "Notion AI", "Zapier / Make", "AI Analytics"],
    idealFor: [
      "Founders & startup operators",
      "Product & marketing managers",
      "Consultants & agency owners",
    ],
    syllabus: [
      {
        week: "Week 01",
        title: "AI Strategy & Opportunity Mapping",
        topics: ["Where AI creates measurable value", "Build vs buy framework", "Case studies across industries"],
      },
      {
        week: "Week 02",
        title: "Marketing, Sales & Content Operations",
        topics: ["Brand-consistent content workflows", "Lead research & personalization", "Customer support assistants"],
      },
      {
        week: "Week 03",
        title: "Operations & No-Code Automation",
        topics: ["Automating repetitive reporting", "SOPs & internal knowledge bots", "Team adoption playbooks"],
      },
      {
        week: "Week 04",
        title: "Governance, ROI & 90-Day Roadmap",
        topics: ["Data privacy & team guidelines", "Measuring time & cost impact", "Present your business AI plan"],
      },
    ],
    iconName: "briefcase",
    featured: true,
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return coursesData.find((course) => course.slug === slug);
}
