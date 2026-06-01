export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  stats?: { label: string; value: string }[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  gradient: string;
  architecture: {
    frontend: string[];
    backend: string[];
    infrastructure: string[];
    highlights: string[];
  };
}

export const projects: Project[] = [
  {
    id: "trading-cards",
    title: "Trading Card Platform",
    description:
      "Full-stack marketplace with admin systems, payment workflows, Firebase integration, real-time features, and cloud deployment.",
    longDescription:
      "A production-grade trading card platform featuring admin dashboards, payment processing, Firebase real-time sync, deep linking, and cloud-hosted infrastructure for scalable user experiences.",
    category: "Full Stack",
    tech: ["React", "Node.js", "MongoDB", "Firebase", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-cyan-500/20 to-blue-600/20",
    architecture: {
      frontend: ["React", "Admin Dashboard", "Responsive UI"],
      backend: ["Node.js", "Express", "REST APIs", "Firebase"],
      infrastructure: ["AWS", "Cloud Deployment", "Firebase Auth"],
      highlights: [
        "Admin systems and payment workflows",
        "Real-time features with Firebase",
        "Deep linking and cloud deployment",
      ],
    },
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description:
      "Business analytics platform with reports, charts, real-time metrics, and modern dashboard UI for data-driven decisions.",
    longDescription:
      "An analytics dashboard built for reporting, chart visualization, and real-time business metrics with a clean, modern interface designed for operational teams.",
    category: "Dashboard",
    tech: ["React", "Next.js", "Node.js", "Chart.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-purple-500/20 to-pink-600/20",
    architecture: {
      frontend: ["React", "Chart.js", "Dashboard UI"],
      backend: ["Node.js", "REST APIs", "Data aggregation"],
      infrastructure: ["AWS", "MongoDB"],
      highlights: [
        "Reports and business analytics",
        "Real-time metrics visualization",
        "Modern responsive dashboard design",
      ],
    },
  },
  {
    id: "cloud-admin",
    title: "Cloud Admin Panel",
    description:
      "Secure admin platform with role management, authentication workflows, API architecture, and cloud-native design.",
    longDescription:
      "A cloud admin panel for managing roles, admin workflows, secure authentication, and API-driven operations with a scalable backend architecture.",
    category: "Cloud",
    tech: ["Next.js", "Node.js", "AWS", "MongoDB", "Firebase"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-emerald-500/20 to-cyan-600/20",
    architecture: {
      frontend: ["Next.js", "Admin UI", "Role-based views"],
      backend: ["Node.js", "Express", "Secure Auth APIs"],
      infrastructure: ["AWS", "CloudFront", "S3"],
      highlights: [
        "Role management and admin workflows",
        "Secure authentication architecture",
        "Cloud-native API design",
      ],
    },
  },
  {
    id: "news-platform",
    title: "News Platform",
    description:
      "Multi-source news aggregator with filtering, search, dynamic feeds, and responsive UI for content discovery.",
    longDescription:
      "A news platform integrating multiple API sources with advanced filtering, search capabilities, and dynamic feed rendering for a seamless reading experience.",
    category: "Full Stack",
    tech: ["React", "Node.js", "REST APIs", "MongoDB", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-orange-500/20 to-red-600/20",
    architecture: {
      frontend: ["React", "Search & Filters", "Responsive UI"],
      backend: ["Node.js", "Multi-source API integration"],
      infrastructure: ["AWS", "MongoDB"],
      highlights: [
        "Multi-source API aggregation",
        "Advanced filtering and search",
        "Dynamic content feeds",
      ],
    },
  },
  {
    id: "pmo-tool",
    title: "PMO Tool",
    description:
      "Project management platform with team collaboration, reporting systems, and dashboard interfaces for project oversight.",
    longDescription:
      "A PMO tool enabling project management, team collaboration, structured reporting, and dashboard-driven visibility into project progress and deliverables.",
    category: "SaaS",
    tech: ["React", "Node.js", "MongoDB", "Express", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-blue-500/20 to-indigo-600/20",
    architecture: {
      frontend: ["React", "Dashboard UI", "Collaboration views"],
      backend: ["Node.js", "Express", "Project APIs"],
      infrastructure: ["AWS", "MongoDB"],
      highlights: [
        "Project and team management",
        "Reporting and dashboard interfaces",
        "Scalable SaaS architecture",
      ],
    },
  },
];

export const projectCategories = ["All", "Full Stack", "Dashboard", "Cloud", "SaaS"];
