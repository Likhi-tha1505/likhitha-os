export type PortfolioStatus = "Verified" | "Concept" | "Prototype" | "TODO";

export const profile = {
  name: "Sai Likhitha",
  role: "B.Tech Artificial Intelligence and Data Science student",
  institution: "Vishnu Institute of Technology, Bhimavaram",
  introduction: "TODO: owner-approved professional introduction",
  photo: "/assets/images/profile/likhitha-profile.jpg",
};

export const education = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Vishnu Institute of Technology, Bhimavaram",
    status: "Current" as const,
    dates: "TODO: confirm start and expected graduation dates",
  },
];

export const skillGroups = [
  {
    category: "Programming",
    skills: ["Python", "Java", "SQL"],
  },
  {
    category: "Web development",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    category: "AI and machine learning",
    skills: ["TensorFlow", "ML fundamentals", "Computer vision", "NLP"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "OpenAI API", "AWS SageMaker"],
  },
  {
    category: "Computer science fundamentals",
    skills: ["Data structures and algorithms", "DBMS", "OOP", "Statistics"],
  },
] as const;

export const projects = [
  {
    title: "EUNOIA",
    status: "TODO" as PortfolioStatus,
    description:
      "An emotional-support and regret-sharing platform described as a Regret Archive.",
    problem:
      "TODO: owner-approved problem statement and implemented scope.",
    solution:
      "Anonymous regret posts, categories and filtering, reflective interaction, and an AI companion concept.",
    stack: ["TODO: confirm implemented technologies"],
    repository: "https://github.com/Likhi-tha1505/EUNOIA-WEB",
    demo: null,
  },
  {
    title: "AI-Powered Sports Talent Assessment Platform",
    status: "Concept" as PortfolioStatus,
    description:
      "A lightweight ML-based sports talent assessment concept with real-time analytics and a gamified interface.",
    problem: "TODO: owner-approved problem statement.",
    solution: "TODO: confirm implementation scope and architecture.",
    stack: ["TODO: confirm technologies"],
    repository: null,
    demo: null,
  },
  {
    title: "Power Consumption Monitoring and Optimization",
    status: "Concept" as PortfolioStatus,
    description:
      "A web application concept for monitoring and optimizing power consumption.",
    problem: "TODO: owner-approved problem statement.",
    solution: "TODO: confirm implementation scope and architecture.",
    stack: ["TODO: confirm technologies"],
    repository: null,
    demo: null,
  },
  {
    title: "SkillCraft Data Analytics Tasks",
    status: "Prototype" as PortfolioStatus,
    description:
      "Data analysis tasks covering world population data and US accident data.",
    problem: "TODO: owner-approved task summaries.",
    solution:
      "Task 03: World Bank population dataset analysis. Task 04: US Accidents March 2023 dataset analysis.",
    stack: ["TODO: confirm analysis tools"],
    repository: null,
    demo: null,
  },
] as const;

export const achievements = [
  { title: "R&D Hackathon, VIT", date: "April 2024", status: "TODO: verify team-lead wording" },
  { title: "Failathon, VIT", date: "September 2024", status: "TODO: verify result and certificate" },
  { title: "TechXplore AI&DS", date: "August 2025", status: "TODO: verify participation or award" },
  { title: "Smart India Hackathon 2025", date: "September 2025", status: "TODO: verify participation stage" },
  { title: "NSS volunteer activity", date: "September 2024", status: "TODO: verify details" },
  { title: "ISRO volunteer activity", date: "2024", status: "TODO: verify official description" },
  { title: "Google Cloud Arcade Facilitator Program", date: "2026", status: "TODO: verify exact milestone" },
] as const;

export const contact = {
  github: "https://github.com/Likhi-tha1505",
  linkedin: null,
  email: null,
};
