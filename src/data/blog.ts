export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "Designing Multi-Region Cloud Architecture on AWS",
    excerpt:
      "A deep dive into building resilient, globally distributed systems with Route 53, CloudFront, and cross-region replication strategies.",
    category: "Cloud Architecture",
    readTime: "12 min",
    date: "2024-03-15",
    tags: ["AWS", "Architecture", "Scalability"],
  },
  {
    id: "blog-2",
    title: "Migrating from Firebase to Custom Backend: Lessons Learned",
    excerpt:
      "Our journey migrating a real-time app from Firebase to a custom Node.js backend while maintaining zero downtime.",
    category: "Backend",
    readTime: "8 min",
    date: "2024-01-22",
    tags: ["Firebase", "Migration", "Node.js"],
  },
  {
    id: "blog-3",
    title: "Scaling WebSocket Connections to 100K Concurrent Users",
    excerpt:
      "Architecture patterns and optimization techniques for horizontally scaling real-time messaging systems.",
    category: "Scaling Systems",
    readTime: "10 min",
    date: "2023-11-08",
    tags: ["WebSocket", "Redis", "Scaling"],
  },
  {
    id: "blog-4",
    title: "DevOps Pipeline Optimization: From 2 Hours to 15 Minutes",
    excerpt:
      "How we rebuilt our CI/CD pipeline with parallel testing, caching strategies, and intelligent deployment gates.",
    category: "DevOps",
    readTime: "7 min",
    date: "2023-09-14",
    tags: ["CI/CD", "Docker", "Kubernetes"],
  },
  {
    id: "blog-5",
    title: "Integrating LLMs into Production: A Practical Guide",
    excerpt:
      "Best practices for building reliable AI-powered features with proper error handling, caching, and cost optimization.",
    category: "AI Engineering",
    readTime: "15 min",
    date: "2024-02-28",
    tags: ["AI", "LLM", "Production"],
  },
  {
    id: "blog-6",
    title: "GraphQL Federation at Scale: Our Experience",
    excerpt:
      "Implementing a federated GraphQL architecture across 50+ microservices with Apollo Router.",
    category: "API Design",
    readTime: "11 min",
    date: "2023-07-19",
    tags: ["GraphQL", "Microservices", "Apollo"],
  },
];
