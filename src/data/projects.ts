export interface CaseStudyData {
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  architectureOverview: string;
  developmentProcess: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  featured: boolean;
  tags: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  caseStudy: CaseStudyData;
  accentColor: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "ayurlex",
    title: "AYURLEX",
    subtitle: "AI-Powered Ayurveda IPR Research Platform",
    category: "Artificial Intelligence / Research Technology",
    description:
      "An AI-powered evidence-grounded research platform designed for Ayurveda Intellectual Property Rights and regulatory research. The system focuses on retrieving reliable evidence, organizing research information, and supporting jurisdiction-aware research workflows.",
    featured: true,
    tags: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Generative AI",
      "RAG"
    ],
    githubUrl: "https://github.com/vipulmali26/Ayurlex",
    liveUrl: null,
    accentColor: "from-purple-600/30 to-violet-900/20",
    highlights: [
      "Retrieval-Augmented Generation (RAG) pipeline",
      "Vector embeddings using pgvector",
      "Evidence citation & cross-jurisdiction mapping",
      "Specialized IPR regulatory classification"
    ],
    caseStudy: {
      problemStatement:
        "Ayurvedic scientific heritage and classical formulation data often face intellectual property vulnerabilities, biopiracy risks, and fragmented documentation across non-standardized ancient and modern texts. Researchers, regulatory reviewers, and patent attorneys struggle to rapidly extract cited, jurisdiction-aware prior art evidence to safeguard indigenous medicine innovations.",
      solution:
        "AYURLEX solves this by combining high-precision semantic retrieval with Generative AI verification. Built on FastAPI and PostgreSQL with pgvector, it indexes domain-curated clinical and botanical texts to provide ground-truth cited answers, patent classification tagging, and regulatory evidence exploration.",
      keyFeatures: [
        "AI-Powered Research Assistance with conversational query context",
        "Retrieval-Augmented Generation (RAG) with hallucination mitigation",
        "Evidence-Grounded Responses linked to verified traditional formulations",
        "Jurisdiction-Aware Patent & Prior Art Citation Mapping",
        "IPR Research Classification and categorisation engine",
        "High-performance vector similarity search via pgvector",
        "Modern responsive interface built with React & Vite"
      ],
      architectureOverview:
        "A decoupled microservice architecture: Client SPA (React + Vite) communicating via async REST endpoints with FastAPI. The backend orchestrates hybrid search over PostgreSQL (relational tables) and pgvector (vector embeddings), injecting retrieved citations into LLM prompt contexts for verified evidence synthesis.",
      developmentProcess: [
        "Requirements gathering analyzing Indian Patent Office & TKDL research workflows",
        "Data ingestion & chunking strategy optimized for classical Ayurvedic terminology",
        "Vector database schema design using pgvector and cosine distance indexing",
        "FastAPI backend implementation with asynchronous streaming endpoints",
        "React frontend UI with citation preview cards and responsive search"
      ]
    }
  },
  {
    id: "sih-avinya",
    title: "SIH Avinya",
    subtitle: "Jharkhand Crowdsourcing & Innovation Platform",
    category: "Social Innovation / Web Application",
    description:
      "A digital platform concept designed to crowdsource societal challenges in Jharkhand and connect citizens, higher education institutions, and industry to encourage collaborative problem-solving.",
    featured: true,
    tags: [
      "React",
      "JavaScript",
      "Node.js",
      "Tailwind CSS",
      "Crowdsourcing",
      "Collaborative Workflow"
    ],
    githubUrl: null,
    liveUrl: null,
    accentColor: "from-cyan-600/30 to-blue-900/20",
    highlights: [
      "Smart India Hackathon project concept",
      "Citizen-to-institution problem routing",
      "Collaborative challenge lifecycle management",
      "Community participation & voting portal"
    ],
    caseStudy: {
      problemStatement:
        "Rural and urban citizens in Jharkhand frequently encounter localized socio-economic, environmental, and infrastructural bottlenecks that lack a direct, transparent channel to university researchers, engineering students, and local administrative bodies capable of inventing solutions.",
      solution:
        "Team Avinya designed a streamlined crowdsourcing portal where grassroots citizens can submit verifiable problem statements. Educational institutions and student innovators can adopt these challenges for capstone research, hackathons, and industrial mentorship.",
      keyFeatures: [
        "Societal challenge submission with geographic categorization",
        "Crowdsourced problem verification and upvoting system",
        "Multi-stakeholder collaboration between citizens, academia, and industry",
        "Challenge discovery filtering by sector (Agriculture, Water, Energy, Health)",
        "Innovation milestone tracker for student teams adopting community problems",
        "Accessible, mobile-first responsive web design"
      ],
      architectureOverview:
        "A modular web application architecture featuring intuitive submission workflows, role-based dashboards for community observers, student developers, and academic evaluators, backed by a persistent datastore and responsive UI.",
      developmentProcess: [
        "Problem scoping during Smart India Hackathon ideation rounds",
        "User flow mapping for non-technical citizen submissions and college project reviews",
        "Component-driven UI prototyping with focus on regional accessibility",
        "Evaluation workflow logic design connecting challenges with solvers"
      ]
    }
  },
  {
    id: "samanvay-portal",
    title: "Samanvay Portal",
    subtitle: "Institutional Information & Collaboration Portal",
    category: "Web Application / Collaboration Platform",
    description:
      "A web portal project focused on organizing digital information and enabling users to interact with platform resources through a modern web interface.",
    featured: true,
    tags: [
      "JavaScript",
      "HTML",
      "CSS",
      "Web Architecture",
      "Resource Management"
    ],
    githubUrl: null,
    liveUrl: null,
    accentColor: "from-indigo-600/30 to-purple-900/20",
    highlights: [
      "Centralized resource indexing & discovery",
      "Structured institutional taxonomy",
      "Clean, modern web interface",
      "Accessible information architecture"
    ],
    caseStudy: {
      problemStatement:
        "Institutions and peer groups frequently suffer from dispersed notices, duplicated repositories, and poor discoverability of operational resources, hindering efficient collaboration and productivity.",
      solution:
        "Samanvay Portal consolidates operational assets into a structured, searchable dashboard that streamlines resource lookup, role-based interaction, and coordinated institutional updates.",
      keyFeatures: [
        "Centralized digital information cataloging",
        "Categorized resource exploration and download hub",
        "Modular interface design ensuring clear visual hierarchy",
        "Cross-device responsive layout with accessibility support"
      ],
      architectureOverview:
        "A clean web portal implementation structured with semantic HTML, modular styling, and client-side routing logic designed for lightweight, rapid information retrieval.",
      developmentProcess: [
        "Information architecture design and taxonomy structuring",
        "Iterative UI styling focused on typography readability and fast page loads",
        "Usability validation across desktop and mobile screens"
      ]
    }
  }
];

export const moreProjects: Project[] = [
  {
    id: "agentic-rag-lab",
    title: "Autonomous RAG & Agentic Workflows",
    subtitle: "Experimental AI Agent Architecture",
    category: "Artificial Intelligence / RAG",
    description:
      "Exploratory implementation testing autonomous agents equipped with multi-step reasoning, external tool-use schemas, and semantic memory caching.",
    featured: false,
    tags: ["Python", "FastAPI", "AI Agents", "LangChain/RAG", "Vector Embeddings"],
    githubUrl: null,
    liveUrl: null,
    accentColor: "from-emerald-600/30 to-teal-900/20",
    highlights: [
      "Dynamic prompt decomposition",
      "Tool-calling verification loops",
      "Semantic memory persistence"
    ],
    caseStudy: {
      problemStatement:
        "Standard zero-shot LLM queries suffer from hallucinations and context limits when executing multi-turn analytical tasks across diverse data structures.",
      solution:
        "Engineered an agentic workflow harness that breaks down user queries into sub-tasks, performs verification calls, and synthesizes accurate multi-source outputs.",
      keyFeatures: [
        "Sub-goal planning and self-correction loops",
        "Vector-grounded factual retrieval",
        "Standardized JSON tool calling"
      ],
      architectureOverview:
        "Python backend orchestrating iterative agent loops with specialized retrieval hooks and schema validation.",
      developmentProcess: [
        "Prototyping agent execution loops",
        "Benchmarking hallucination reduction with ground-truth verification"
      ]
    }
  },
  {
    id: "data-pipeline-suite",
    title: "High-Performance Data Analytics Suite",
    subtitle: "Tabular Processing & Vectorized Operations",
    category: "Data Analytics / Python",
    description:
      "Data pipeline automation scripts leveraging Pandas and NumPy for rapid ingestion, structural cleaning, and statistical summarization.",
    featured: false,
    tags: ["Python", "Pandas", "NumPy", "Data Engineering", "Automation"],
    githubUrl: null,
    liveUrl: null,
    accentColor: "from-amber-600/30 to-orange-900/20",
    highlights: [
      "Vectorized dataframe transformations",
      "Automated anomaly and null detection",
      "Structured JSON/CSV exports"
    ],
    caseStudy: {
      problemStatement:
        "Manual data cleaning and un-optimized loops on large tabular datasets lead to severe memory bottlenecks and slow turnaround times in analytical workflows.",
      solution:
        "Created optimized batch-processing modules utilizing NumPy vectorized operations and memory-efficient Pandas dtypes.",
      keyFeatures: [
        "Batch data ingestion and validation",
        "Outlier detection using statistical heuristics",
        "Reproducible data transformation pipelines"
      ],
      architectureOverview:
        "Modular Python scripts with reusable functional pipeline operators.",
      developmentProcess: [
        "Algorithmic optimization eliminating Python for-loops",
        "Memory profiling and pipeline modularization"
      ]
    }
  }
];
