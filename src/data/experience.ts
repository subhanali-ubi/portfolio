export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "exp-txend",
    company: "Txend",
    role: "Senior Software Engineer",
    period: "Feb 2023 — Present",
    location: "Lahore, Punjab, Pakistan",
    description:
      "Leading development of scalable software solutions, implementing modern technologies to optimize system performance and deliver production-grade products.",
    achievements: [
      "Led development of innovative software solutions with a focus on scalable architecture",
      "Implemented cutting-edge technologies to optimize system performance and streamline processes",
      "Delivered high-quality software products contributing to company growth",
    ],
    tech: ["React", "Node.js", "AWS", "MongoDB", "TypeScript"],
  },
  {
    id: "exp-ubiquify",
    company: "Ubiquify Digital",
    role: "Software Engineer",
    period: "Lahore",
    location: "Lahore, Pakistan",
    description:
      "Contributing to full-stack product development and cloud-native digital solutions. Details available on LinkedIn profile.",
    achievements: [],
    tech: ["React", "Next.js", "Node.js", "AWS"],
  },
  {
    id: "exp-bloctech",
    company: "BlocTech Solutions",
    role: "Software Engineer",
    period: "Jan 2022 — Feb 2023",
    location: "Faisalabad, Punjab, Pakistan",
    description:
      "Built and maintained software solutions across the engineering stack in a fast-paced development environment.",
    achievements: [
      "Developed and delivered software features across full-stack applications",
      "Collaborated on scalable backend and frontend implementations",
    ],
    tech: ["JavaScript", "Node.js", "React", "MongoDB"],
  },
  {
    id: "exp-softrix",
    company: "Softrix Technologies",
    role: "Associate Software Engineer",
    period: "Jan 2020 — Dec 2021",
    location: "Faisalabad, Punjab, Pakistan",
    description:
      "Developed web and mobile applications, contributing to client projects across multiple technology stacks.",
    achievements: [
      "Built client-facing applications with modern JavaScript frameworks",
      "Participated in full software development lifecycle from design to deployment",
    ],
    tech: ["React", "Node.js", "JavaScript", "MongoDB"],
  },
  {
    id: "exp-gamicacloud",
    company: "Gamicacloud",
    role: "Frontend Developer",
    period: "Jan 2019 — Dec 2019",
    location: "Pakistan",
    description:
      "Focused on frontend development using modern JavaScript, MERN stack patterns, and responsive UI implementation.",
    achievements: [
      "Developed responsive user interfaces for web applications",
      "Worked with MERN stack and modern frontend tooling",
    ],
    tech: ["React", "JavaScript", "HTML/CSS", "Node.js"],
  },
];

export const totalExperience = "7+ years";
