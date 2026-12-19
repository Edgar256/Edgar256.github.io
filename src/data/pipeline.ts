export type PipelineStep = {
  id: string;
  label: string;
  title: string;
  body: string;
  tags: string[];
};

export const pipelineSteps: PipelineStep[] = [
  {
    id: "commit",
    label: "Commit",
    title: "Small changes, easy to review",
    body: "Work is split into small increments, so each change does one thing and is easy to review, easy to test and easy to roll back. Changes go up as pull requests with a clear description of what they do and why, which keeps the history readable and lets the team plan and review work in small steps.",
    tags: ["Git", "Pull requests"],
  },
  {
    id: "review",
    label: "Review",
    title: "A second pair of eyes",
    body: "Code review checks design, security and style before anything merges, and it holds the team to one standard of quality and consistency. It is also where junior developers learn the codebase and the reasoning behind decisions, which is how I mentor them in practice, not just in meetings.",
    tags: ["Code review", "Mentoring"],
  },
  {
    id: "test",
    label: "Test",
    title: "Automated on every push",
    body: "Every push triggers a pipeline that builds the app in Docker and runs the automated test suite, so a broken change is caught within minutes and before it reaches anyone. Bitbucket Pipelines and Jenkins handle the automation, and Jest covers the tests, so the same checks run the same way for every change.",
    tags: ["Bitbucket Pipelines", "Jenkins", "Docker", "Jest"],
  },
  {
    id: "secure",
    label: "Secure",
    title: "Security before release",
    body: "Access rules, dependencies and infrastructure are reviewed as part of delivery, not bolted on after it, so problems are fixed while the change is still small and fresh. Treating security as a regular step of the pipeline is how I cut vulnerabilities by 40% at Simba Group.",
    tags: ["Security review", "Access control"],
  },
  {
    id: "deploy",
    label: "Deploy",
    title: "Repeatable releases",
    body: "Ansible and CI/CD pipelines ship every release the same way, so deploying is routine and low-risk instead of a special event. The same approach carried the move of services from on-premises to AWS, which improved uptime and scalability, and the Docker images keep what runs in production identical to what was tested.",
    tags: ["Ansible", "AWS", "Docker"],
  },
  {
    id: "monitor",
    label: "Monitor",
    title: "Know before users do",
    body: "Monitoring and error handling surface problems early, so I hear about an issue before a user does and can fix it while it is still small. At ShareCARD, adding this monitoring and error handling reduced downtime by 35%, and what it shows feeds straight back into the next small change.",
    tags: ["Monitoring", "Error handling"],
  },
];
