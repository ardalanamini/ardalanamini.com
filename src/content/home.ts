export const PROFILE = {
  name           : "Ardalan Amini",
  availability   : "Open for Opportunities",
  careerStartYear: 2016,
  introduction   : "I’m a senior software engineer and team lead. I’ve built backends for payroll and payments."
    + " My open-source projects range from a Node.js framework to a Git review app.",
  biography: "I’m Ardalan Amini, a senior software engineer with over 10 years of experience building"
    + " web applications and more than four years leading teams. I focus on software that’s easy to maintain"
    + " and tools that help developers work faster.",
  skills: ["Backend architecture", "Team leadership", "Service reliability", "Developer tools"],
};

export const SECTIONS = {
  resume  : { title: "Résumé" },
  projects: {
    title      : "Projects",
    description: "Explore my open-source projects by name or technology.",
    bezelLabel : "Open Source Repositories & Contributions",
  },
  experience: {
    title      : "Experience",
    description: "Five roles in software engineering, from HR systems to payments.",
  },
  techStack: {
    title      : "Tech Stack",
    description: "The foundational technologies I use to build scalable, secure,"
      + " and performant backend infrastructures.",
  },
};

export const CONTACT = {
  title      : "Get in touch",
  heroLabel  : "Get in Touch",
  description: "Available for architectural consulting and high-performance software engineering.",
  email      : "ardalanamini22@gmail.com",
  emailLabel : "Say hello",
};

export const SOCIAL_LINKS = {
  github: {
    label: "GitHub",
    url  : "https://github.com/ardalanamini",
  },
  linkedin: {
    label: "LinkedIn",
    url  : "https://www.linkedin.com/in/ardalanamini/",
  },
  telegram: {
    label: "Telegram",
    url  : "https://t.me/ardalanamini",
  },
} as const;

export const TECH_STACK = [
  {
    name : "Languages",
    icon : "typewriter",
    items: ["TypeScript", "Go", "PHP", "C++", "Kotlin", "Rust", "CSS"],
  },
  {
    name : "Databases & Storage",
    icon : "disks",
    items: ["MongoDB", "PostgreSQL", "Redis", "S3"],
  },
  {
    name : "Infrastructure",
    icon : "servers",
    items: ["Kubernetes", "Docker", "AWS", "Terraform", "DigitalOcean", "Grafana", "Sentry"],
  },
  {
    name : "Security",
    icon : "lock",
    items: ["OAuth2", "JWT", "TLS/SSL", "Pen-testing"],
  },
  {
    name : "Frameworks & Libraries",
    icon : "books",
    items: ["Nest.js", "Fiber", "Spring", "React.js", "Next.js", "Express", "Laravel", "JUnit", "Jest"],
  },
  {
    name : "Tools",
    icon : "toolbox",
    items: ["Jira", "GitHub", "GitLab", "Linear", "Trello", "Zed", "Visual Studio Code", "WebStorm", "GoLand", "Git"],
  },
] as const;

export const REPOSITORIES = {
  changelog: {
    title      : "GitHub Automatic Changelog",
    description: "Turn commit messages into a changelog with a GitHub Action you can customize.",
    tech       : ["Node.js", "TypeScript", "GitHub Actions"],
    details    : ["GitHub Action", "Sep 2020"],
    link       : "https://github.com/ardalanamini/auto-changelog",
  },
  kutt: {
    title      : "Kutt.it Node.js Client",
    description: "A TypeScript client for the Kutt URL shortener that works in Node.js and the browser.",
    tech       : ["Node.js", "TypeScript"],
    details    : ["API client", "Nov 2018"],
    link       : "https://github.com/ardalanamini/node-kutt",
  },
  diffest: {
    title      : "Diffest",
    description: "A desktop app for reviewing Git changes. Compare branches, inspect commits, or review"
      + " uncommitted work. Group files and mark them as viewed to pick up where you left off.",
    tech   : ["Tauri", "Svelte", "Rust"],
    details: ["Desktop app", "Dec 2026"],
    link   : "https://github.com/ardalanaminidotcom/diffest",
  },
  foxify: {
    title      : "Foxify",
    description: "A fast, easy to use & typescript ready web framework for Node.js",
    tech       : ["TypeScript", "Pnpm"],
    details    : ["Web framework", "Feb 2018"],
    link       : "https://github.com/foxifyjs/foxify",
  },
  prototyped: {
    title      : "Prototyped.js",
    description: "Common Typescript ready helpers & prototypes available for both Server-Side"
      + " and Client-Side applications.",
    tech   : ["TypeScript"],
    details: ["Utility library", "Jan 2018"],
    link   : "https://github.com/ardalanamini/prototyped.js",
  },
};

export const PROJECTS = Object.values(REPOSITORIES);

export const EXPERIENCES = [
  {
    company    : "XCoins",
    marker     : "coin",
    role       : "Senior Software Engineer – Back End Team Lead",
    period     : "Sep 2022 – Nov 2026",
    location   : "Full-time · Remote · Malta",
    description: [
      "I led five backend engineers. We maintained 99.99% uptime across five critical AWS microservices.",
      "I designed and launched backends for new products. Database and service improvements made API responses"
      + " 30% faster and cut infrastructure costs by 20%.",
      "Moving to a monorepo cut development time by 25%. Changes to our CI/CD pipelines cut deployment time by 60%.",
      "I worked with frontend and QA engineers to speed up integration testing and releases by 40%.",
    ],
    achievements: [
      "Nest.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    company    : "AdaKerja",
    marker     : "calendar",
    role       : "Senior Software Engineer",
    period     : "Jul 2020 – Jul 2022",
    location   : "Full-time · Remote · Singapore",
    description: [
      "I designed a backend with Docker and AWS Lambda for a platform with over 100,000 users"
      + " and 10,000 jobs. We cut onboarding time by 15%.",
      "New features increased user growth by 35% and engagement by 20%.",
      "I built an automated testing framework that reduced production bugs by 30%.",
    ],
    achievements: [
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "AWS Lambda",
    ],
  },
  {
    company    : "AInfluencer",
    marker     : "camera",
    role       : "Senior Backend Developer",
    period     : "Jul 2019 – Jul 2020",
    location   : "Full-time · Remote · Canada",
    description: [
      "I added real-time editing to in-app messages. Businesses and influencers could work on"
      + " content together in groups of up to five.",
      "I led the adoption of new technologies that sped up feature deployment by 20%."
      + " The backend architecture I designed improved development efficiency by 25%.",
    ],
    achievements: ["Express.js", "TypeScript", "Laravel", "MongoDB", "CI/CD"],
  },
  {
    company    : "Chibaki",
    marker     : "briefcase",
    role       : "Senior Back End Developer",
    period     : "Aug 2018 — Feb 2019",
    location   : null,
    description: [
      "Online platform to find local professionals suitable for the posted jobs that consisted of two sides,"
      + " employers & professionals.",
    ],
    achievements: ["Express.js", "Mongoose.js", "Jest", "MongoDB", "Docker"],
  },
  {
    company    : "Jahangostar Pars Raden",
    marker     : "folder",
    role       : "Software Engineer",
    period     : "Nov 2016 — Sep 2018",
    location   : null,
    description: [
      "Cloud based human resource management system allowing HR teams and business owners to manage and automate"
      + " contracts, attendances, leaves & salaries.",
    ],
    achievements: ["Laravel", "MariaDB", "React.js", "Redis", "Docker"],
  },
] as const;

export const EXPERIENCE_SUMMARY = `More than 10 years of experience, ${ EXPERIENCES.length } roles,`
  + ` ${ PROJECTS.length } open-source projects... Only one motivated software engineer!`;
