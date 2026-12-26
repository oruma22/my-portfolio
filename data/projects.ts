export type Category = "Backend" | "Automation" | "AI Applications";

export interface Project {
  title: string;
  category: Category;
  description: string;
  tech: string[];
  github: string;
  docs?: string;
  visual: "recipe" | "streak" | "grace";
  stage: string;
  problem: string;
  approach: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    title: "Auto Streak",
    category: "Automation",
    description: "A consistency dashboard for automation builders to complete daily challenges, submit proof of work and monitor their learning progress.",
    tech: ["Next.js", "TypeScript", "Insforge", "n8n"],
    github: "https://github.com/oruma22/AUTO",
    visual: "streak",
    stage: "In development",
    problem: "Learning automation consistently is difficult when projects, progress and proof of work live in separate places.",
    approach: "Designed a dashboard that brings challenge generation, submission history, profile metrics and a leaderboard together, with persistent backend storage.",
    highlights: ["Daily challenge and proof submission workflow", "Authentication and persisted profile metrics", "Review and validation feedback"],
  },
  {
    title: "Recipe API",
    category: "Backend",
    description: "A RESTful recipe service that combines authentication, role-based access, structured data and cloud image management.",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "Jest"],
    github: "https://github.com/oruma22/Recipe-API",
    docs: "https://github.com/oruma22/Recipe-API#readme",
    visual: "recipe",
    stage: "Portfolio project",
    problem: "A recipe application needs a reliable backend that protects write operations and stores recipe and image data consistently.",
    approach: "Built a modular Express API with MongoDB, request validation, JWT authentication, role-based authorization and Cloudinary image storage.",
    highlights: ["Recipe CRUD and role-based permissions", "Centralized validation and error handling", "Integration tests with Jest and Supertest"],
  },
  {
    title: "Grace Worship Centre",
    category: "AI Applications",
    description: "A church website prototype exploring how AI-assisted content can make information more accessible to a congregation.",
    tech: ["React", "TypeScript", "Vite", "Gemini API"],
    github: "https://github.com/oruma22/grace-worhip-center",
    visual: "grace",
    stage: "Prototype",
    problem: "Church websites need a straightforward way to communicate useful, current information to the congregation.",
    approach: "Developed a responsive website prototype using React and TypeScript, with the Gemini API to explore AI-assisted information delivery.",
    highlights: ["Responsive React interface", "Gemini API integration", "Prototype focused on congregational information"],
  },
];
