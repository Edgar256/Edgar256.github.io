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
    title: "Web apps and APIs",
    summary:
      "Secure, scalable back ends and the interfaces on top of them, built with NestJS, Node.js, React and Angular.",
    proof: "APIs I delivered at ShareCARD lifted user engagement by 20%.",
  },
  {
    title: "Mobile apps",
    summary:
      "React Native apps with Node.js and MongoDB back ends, including automatic updates and WhatsApp messaging integrations.",
  },
  {
    title: "DevOps and CI/CD",
    summary:
      "Docker, Ansible, Bitbucket and Jenkins pipelines, AWS migrations, and monitoring that catches problems early.",
    proof:
      "Monitoring work cut downtime by 35%; security work cut vulnerabilities by 40%.",
  },
  {
    title: "Data dashboards",
    summary:
      "Analytics platforms and dashboards on AWS Athena and Preset.io that turn raw data into decisions.",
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
    role: "Senior Full Stack Engineer",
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
];

export const contact = {
  email: "tinka.edgar@gmail.com",
  linkedin: "https://www.linkedin.com/in/tinkamanyire-edgar/",
  github: "https://github.com/Edgar256",
  cv: "images/EDGAR%20TINKAMANYIRE%20RESUME.pdf",
};

export const navItems: Array<{ id: string; label: string }> = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];
