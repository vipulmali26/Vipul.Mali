export interface PersonalInfo {
  name: string;
  title: string;
  headline: string;
  bio: string;
  longBio: string[];
  focusAreas: string[];
  status: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  expectedGraduation: string;
  college: string;
  degree: string;
  mainCta: string;
  secondaryCta: string;
  coreValues: { title: string; description: string }[];
}

export const personalInfo: PersonalInfo = {
  name: "Vipul Mali",
  title: "AI & Software Developer",
  headline: "I build intelligent applications that solve real-world problems.",
  bio: "Third-year IT engineering student passionate about AI, software development, and building real-world applications.",
  longBio: [
    "I am a third-year Information Technology engineering student passionate about Artificial Intelligence, software development, and building real-world applications.",
    "My journey revolves around exploring emerging technologies, developing innovative projects, and solving practical problems through software.",
    "I am particularly interested in Generative AI, RAG systems, AI agents, and software development.",
    "I believe in continuous learning, experimentation, and building technology that creates meaningful value."
  ],
  focusAreas: [
    "Artificial Intelligence and Generative AI",
    "Software Development & Architecture",
    "AI Agents and RAG Systems",
    "Database Engineering",
    "Innovative Software Solutions"
  ],
  status: "Open to internships, placement opportunities, collaboration, and relevant development opportunities.",
  location: "Dhule, Maharashtra, India",
  email: "vipulmhajan26@gmail.com",
  github: "https://github.com/vipulmali26/Ayurlex",
  linkedin: "https://www.linkedin.com/in/vipulmli26",
  expectedGraduation: "2028",
  college: "Shri Vile Parle Kelvani Mandal Institute of Technology, Dhule",
  degree: "B.Tech / B.E. Information Technology",
  mainCta: "View My Work",
  secondaryCta: "Let's Connect",
  coreValues: [
    {
      title: "Solve Real-World Problems",
      description: "Developing solutions that tackle tangible, high-impact societal and technical challenges."
    },
    {
      title: "Continuous Learning",
      description: "Constantly upgrading technical depth, exploring new frameworks, and refining system design."
    },
    {
      title: "Build Innovative Solutions",
      description: "Combining modern web stacks with intelligent AI workflows to create practical products."
    },
    {
      title: "Contribute to Open Source",
      description: "Believing in community collaboration, transparent knowledge sharing, and peer growth."
    },
    {
      title: "Experiment with Emerging Tech",
      description: "Pioneering agentic architectures, RAG pipelines, and generative paradigms."
    }
  ]
};

export const impactMetrics = [
  {
    number: "3+",
    label: "Featured Projects",
    description: "Built & architected full-stack & AI systems"
  },
  {
    number: "AI",
    label: "AI-Powered Focus",
    description: "RAG, Agentic Workflows & LLM Integration"
  },
  {
    number: "2028",
    label: "Expected Graduation",
    description: "B.Tech Information Technology"
  },
  {
    number: "Open",
    label: "To Opportunities",
    description: "Internships & Technical Collaborations"
  }
];
