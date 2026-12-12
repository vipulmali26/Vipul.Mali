export interface SkillItem {
  name: string;
  highlight?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    description: "Intelligent systems, generative architectures, and retrieval pipelines",
    iconName: "Cpu",
    skills: [
      { name: "Artificial Intelligence", highlight: true },
      { name: "Machine Learning", highlight: true },
      { name: "Generative AI", highlight: true },
      { name: "RAG (Retrieval-Augmented Generation)", highlight: true },
      { name: "AI Agents", highlight: true }
    ]
  },
  {
    title: "Programming Languages",
    description: "Core algorithmic foundations and language runtimes",
    iconName: "Code2",
    skills: [
      { name: "Python", highlight: true },
      { name: "Java" },
      { name: "C" },
      { name: "JavaScript", highlight: true }
    ]
  },
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, high-performance user interfaces",
    iconName: "Layout",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript", highlight: true }
    ]
  },
  {
    title: "Backend Engineering",
    description: "High-throughput asynchronous APIs and microservices",
    iconName: "Server",
    skills: [
      { name: "FastAPI", highlight: true }
    ]
  },
  {
    title: "Database Systems",
    description: "Relational modeling, structured storage, and query optimization",
    iconName: "Database",
    skills: [
      { name: "MySQL", highlight: true }
    ]
  },
  {
    title: "Data Analytics",
    description: "Data manipulation, vectorized operations, and pipeline processing",
    iconName: "BarChart3",
    skills: [
      { name: "Pandas", highlight: true },
      { name: "NumPy", highlight: true }
    ]
  },
  {
    title: "Development Tools & AI Ecosystem",
    description: "Modern developer environment, version control, and AI-accelerated tooling",
    iconName: "Wrench",
    skills: [
      { name: "Git", highlight: true },
      { name: "GitHub", highlight: true },
      { name: "VS Code" },
      { name: "Google Antigravity", highlight: true },
      { name: "ChatGPT" },
      { name: "Gemini", highlight: true },
      { name: "Claude" },
      { name: "Cursor" },
      { name: "GitHub Copilot" }
    ]
  }
];
