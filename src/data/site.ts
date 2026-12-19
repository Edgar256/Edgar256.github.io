export const tools: string[] = [
  "Node.js",
  "NestJS",
  "TypeScript",
  "React",
  "React Native",
  "Angular",
  "GraphQL",
  "Docker",
  "AWS",
  "Ansible",
  "Jenkins",
  "Bitbucket pipelines",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "Jest",
];

export type Service = { title: string; summary: string; proof?: string };

export const services: Service[] = [
  {
    title: "Full stack, end to end",
    summary:
      "I own a feature from the database to the screen: React and Angular front ends, NestJS and Node.js APIs, SQL and Mongo data, shipped on AWS.",
    proof: "APIs I delivered at ShareCARD lifted user engagement by 20%.",
  },
  {
    title: "Agile delivery",
    summary:
      "I break work into small increments, plan and review them with the team, and keep CI/CD pipelines green so every sprint ends with something shippable.",
  },
  {
    title: "Lead and mentor",
    summary:
      "I guide junior developers through DevOps and delivery practice, and write the tests and workflows that let a team move faster without breaking things.",
  },
  {
    title: "Reliable and secure by default",
    summary:
      "Monitoring, error handling and security review happen while building, not after, including when moving on-premises services to AWS.",
    proof: "35% less downtime at ShareCARD; 40% fewer vulnerabilities at Simba Group.",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Senior FullStack Software Engineer",
    company: "ShareCARD",
    period: "Aug 2024 – Present",
    points: [
      "Guided junior developers in DevOps practices.",
      "Added monitoring and error handling that reduced downtime by 35%.",
      "Streamlined CI/CD deployment workflows.",
      "Delivered scalable, secure APIs that boosted user engagement by 20%.",
    ],
    stack: ["NestJS", "Docker", "MySQL", "TypeScript", "AWS"],
  },
  {
    role: "Web Developer",
    company: "Simba Group Limited",
    period: "May 2023 – Aug 2024",
    points: [
      "Migrated on-premises services to AWS, improving uptime and scalability.",
      "Applied security practices that reduced vulnerabilities by 40%.",
      "Built Bitbucket pipelines for automated deployment.",
      "Tuned performance for a 30% increase in site speed.",
    ],
    stack: ["WordPress", "PHP", "Docker", "AWS", "Pesapal API"],
  },
  {
    role: "Freelance Software Engineer",
    company: "Pixabits Group Limited",
    period: "Sept 2022 – Present",
    points: [
      "Designed and deployed mobile apps with React Native and Node.js.",
      "Built secure back ends with Node.js and MongoDB.",
      "Set up automated testing and deployment workflows.",
    ],
    stack: ["React Native", "MongoDB", "Node.js", "Jest"],
  },
  {
    role: "Software Engineer",
    company: "Mobile Paradigm Group",
    period: "Jan 2018 – Sept 2022",
    points: [
      "Built and maintained web applications with PHP and MySQL back ends, serving about 5,000 users.",
      "Reduced page load time by 40%.",
      "Developed responsive front ends with HTML5 and CSS3.",
      "Built cross-platform mobile apps with Ionic.",
    ],
    stack: ["PHP", "HTML5", "CSS3", "Ionic", "MySQL"],
  },
];

export const contact = {
  email: "tinka.edgar@gmail.com",
  linkedin: "https://www.linkedin.com/in/tinkamanyire-edgar/",
  github: "https://github.com/Edgar256",
  cv: "images/EDGAR%20TINKAMANYIRE%20RESUME.pdf",
};

export const navItems: Array<{ id: string; label: string }> = [
  { id: "how-i-work", label: "How I work" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "pipeline", label: "Delivery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];
