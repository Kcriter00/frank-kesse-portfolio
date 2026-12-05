export type Project = {
  name: string;
  type: string;
  status: string;
  description: string;
  problem: string;
  focus: string;
  tags: string[];
  /** Leave out until the code is public. */
  repoUrl?: string;
  liveUrl?: string;
  /** File in /public, e.g. "/projects/datacon.png" (16:9). */
  image?: string;
};

export const projects: Project[] = [
  {
    name: "DataCon GH",
    type: "Digital commerce platform",
    status: "Deployed",
    description: "My mobile data reselling business, built as a full-stack web platform for MTN, AirtelTigo and Telecel bundles.",
    problem: "Selling data bundles to customers and resellers needs purchasing, accounts and operations in one place.",
    focus: "Connecting a Next.js frontend to a Spring Boot API with JWT and OTP sign-in.",
    tags: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "Redis"],
    repoUrl: "https://github.com/Kcriter00/datacon-gh",
    liveUrl: "https://datacon-gh.vercel.app"
  },
  {
    name: "G-FIN",
    type: "Fraud intelligence platform",
    status: "Final-year project",
    description: "The Ghana Fraud Intelligence Network: a web platform exploring fraud reporting and intelligence.",
    problem: "Structured fraud reports can support awareness, investigation and prevention.",
    focus: "A secure REST API, prototyped with simulated SIM-swap data.",
    tags: ["Next.js", "Java", "Spring Boot", "PostgreSQL"]
  },
  {
    name: "FarmLink",
    type: "Agricultural marketplace",
    status: "Final-year project",
    description: "A smart marketplace for farmers and buyers, aimed at reducing post-harvest loss in Ghana.",
    problem: "Produce can be lost after harvest when it does not reach buyers in time.",
    focus: "A web-first, mobile-friendly experience for farmers on their phones.",
    tags: ["PWA", "REST API", "Marketplace"]
  },
  {
    name: "BudgetBoss",
    type: "Personal finance app",
    status: "Mobile app",
    description: "A finance app for Ghanaian users that reads MTN Mobile Money SMS notifications to track spending.",
    problem: "Recording every Mobile Money transaction by hand is tedious.",
    focus: "Parsing six MoMo message patterns with regular expressions.",
    tags: ["Flutter", "Firebase", "Firestore"]
  },
  {
    name: "Boxy",
    type: "Unified messaging app",
    status: "In progress",
    description: "A mobile app aiming to bring conversations from several messaging platforms into one inbox.",
    problem: "Switching between messaging apps scatters conversations.",
    focus: "A production-quality UI, starting with onboarding and sign-in screens.",
    tags: ["React Native", "Expo", "Zustand", "React Query"]
  },
  {
    name: "GetBack",
    type: "Lost & found platform",
    status: "Product concept",
    description: "A concept for reporting lost and found items, discovering matches and returning belongings.",
    problem: "People who find items may have no easy way to reach the owner.",
    focus: "A simple reporting and matching experience.",
    tags: ["Flutter", "Mobile", "Product design"]
  }
];
