const withScheme = (href: string) => (/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(href) ? href : `https://${href}`);

export const profile = {
  name: "Mark Aljon Reales",
  title: "Software Developer",
  // Rotated through by the typing animation in the hero
  roles: ["Full-Stack Developer", "Backend Developer"],
  tagline: "Full Stack Developer: Laravel, React, AWS, and more.",
  links: [
    { label: "GitHub", href: "https://github.com/0IUwUL" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mark-aljon-reales-729924265" },
    { label: "Email", href: "mailto:markaljonreales@gmail.com" },
  ].map((l) => ({ ...l, href: withScheme(l.href) })),
};

export type StackIcon = "frontend" | "backend" | "cloud" | "messaging" | "data" | "tools";

export const skills: { category: string; icon: StackIcon; items: string[] }[] = [
  { category: "Frontend", icon: "frontend", items: ["React"] },
  { category: "Backend", icon: "backend", items: ["Laravel", "PHP", "REST API"] },
  { category: "Cloud", icon: "cloud", items: ["AWS", "Lambda", "API Gateway"] },
  { category: "Messaging", icon: "messaging", items: ["Twilio", "WebSockets", "Postmark"] },
  { category: "Data Handling", icon: "data", items: ["PostgreSQL", "MySQL"] },
  { category: "Tools", icon: "tools", items: ["Docker", "Git", "Linux (Ubuntu)", "Postman", "AWS CodeCommit", "CodePipeline", "CodeBuild", "CodeDeploy"] },
];
