export type TechCategory = "Frontend" | "Backend" | "Cloud & DevOps" | "Databases" | "Other Tools";

export interface TechItem {
  name: string;
  icon: string;
  description: string;
}

export const techCategories: Record<TechCategory, TechItem[]> = {
  Frontend: [
    { name: "React", icon: "react", description: "Component-based UI development" },
    { name: "Next.js", icon: "nextjs", description: "SSR, SSG & App Router" },
    { name: "TypeScript", icon: "typescript", description: "Type-safe development" },
    { name: "Tailwind CSS", icon: "tailwind", description: "Utility-first styling" },
    { name: "Material UI", icon: "mui", description: "React component library" },
    { name: "Ant Design", icon: "antd", description: "Enterprise UI components" },
  ],
  Backend: [
    { name: "Node.js", icon: "nodejs", description: "Server-side JavaScript" },
    { name: "Express.js", icon: "express", description: "REST API framework" },
    { name: "REST APIs", icon: "rest", description: "API design & integration" },
    { name: "GraphQL", icon: "graphql", description: "Schema-first APIs" },
  ],
  "Cloud & DevOps": [
    { name: "AWS", icon: "aws", description: "Cloud infrastructure & services" },
    { name: "CloudFront", icon: "cloudfront", description: "CDN & edge delivery" },
    { name: "S3", icon: "s3", description: "Object storage" },
    { name: "Firebase", icon: "firebase", description: "Auth, realtime & hosting" },
    { name: "Docker", icon: "docker", description: "Containerization" },
    { name: "CI/CD", icon: "cicd", description: "Automated deployment pipelines" },
  ],
  Databases: [
    { name: "MongoDB", icon: "mongodb", description: "Document database" },
    { name: "PostgreSQL", icon: "postgresql", description: "Relational database" },
    { name: "Redis", icon: "redis", description: "Caching & pub/sub" },
  ],
  "Other Tools": [
    { name: "GitHub", icon: "github", description: "Version control & collaboration" },
    { name: "Postman", icon: "postman", description: "API testing & documentation" },
    { name: "Terraform", icon: "terraform", description: "Infrastructure as Code" },
    { name: "Chart.js", icon: "chartjs", description: "Data visualization" },
  ],
};
