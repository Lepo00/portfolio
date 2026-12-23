export interface Experience {
  company: string;
  role: string;
  location: string;
  locationType: string;
  period: string;
  description: string;
  bullets: string[];
  companyUrl?: string;
  logo?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  grade?: string;
  note?: string;
  url?: string;
  logo?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export const profile = {
  name: "Luca Leporati",
  title: "Backend Engineer",
  tagline: "I make data-heavy backends fast and keep them running. Java, Spring Boot, ClickHouse, and lately AI agents.",
  email: "luca.leporati@outlook.com",
  linkedin: "https://www.linkedin.com/in/luca-leporati",
  github: "https://github.com/Lepo00",
  location: "Brussels, Belgium",
  about: `I am a backend engineer in Brussels and have been a Java developer since 2021. I work at Soda, a data quality platform, where I build product features and make data-heavy systems fast. On ClickHouse, our analytics database, I ran the migration it needed to serve every customer, built the dashboards backend and cut its compute cost by about half. Since mid-2026 I have also worked on AI: backend for AI features, and I led the public API work that lets AI agents do more in the product through MCP. I use coding agents every day. In the evenings I am doing a master's in Applied Informatics (AI and Data Science) at the Vrije Universiteit Brussel, with a thesis on how well LLMs repair Kubernetes manifests. When I am not at a screen, I am in the mountains with my dogs.`,
};

export const experiences: Experience[] = [
  {
    company: "Soda",
    role: "Backend Engineer",
    location: "Brussels",
    locationType: "Onsite",
    period: "Sep 2024 — Present",
    companyUrl: "https://www.soda.io",
    logo: "/portfolio/images/soda.png",
    description:
      "Backend engineer on Soda's data quality platform: Java, Spring Boot, MySQL, ClickHouse, Python, AWS. Main backend author of data standards (reusable sets of checks), from proof of concept to public beta. Promoted in September 2026.",
    bullets: [
      "Ran the sorting-key migration (no downtime) that let ClickHouse serve every customer and switched it on in production, then built the backend of the new dashboards on it: an aggregation API over 18 refreshable materialized views.",
      "Cut ClickHouse compute cost by about half: new sorting keys on the production tables while data kept flowing, bounded refresh reads and one replica fewer per production service. US p99 query latency went from 1.2-2 s to 230-350 ms.",
      "Redesigned dataset discovery for very large data sources. The backend used to run out of memory after 6 minutes on 30,000 datasets. It now ingests 50,000 in 5 seconds in a test, and took one minute for 62,000 in the first production run.",
      "Built admission control for scan uploads: under load the backend answers 429 with Retry-After and clients retry (Java backend, both Python engines). Batched the ingestion write path.",
      "Built backend and infrastructure for AI features, and led the public REST API work that lets AI agents do more through MCP.",
      "On call for the backend: incident root causes, customer escalations, SOC 2 capacity reviews.",
      "Work with coding agents every day (Claude Code, Codex). Colleagues use agent skills I wrote, and I set up agent code review in CI for two repositories.",
    ],
  },
  {
    company: "European Parliament",
    role: "Java Software Engineer",
    location: "Brussels",
    locationType: "Onsite",
    period: "Mar 2024 — Aug 2024",
    companyUrl: "https://www.europarl.europa.eu",
    logo: "/portfolio/images/european-parliament.png",
    description:
      "Traineeship in the Webmaster Unit of the Directorate-General for Communication, selected among 200 applicants. Working language: English.",
    bullets: [
      "Started with testing and defect reports, then built front-end and back-end features for Scribo, the in-house CMS behind the Parliament's news website.",
      "Java 15, Spring Boot, Hibernate, Flyway, Oracle SQL, CI/CD.",
    ],
  },
  {
    company: "Capgemini",
    role: "Software Engineer",
    location: "Milan",
    locationType: "Hybrid",
    period: "Jan 2023 — Mar 2024",
    companyUrl: "https://www.capgemini.com",
    logo: "/portfolio/images/capgemini.png",
    description:
      "Consultant for SIMEST (CDP group), a state-owned company that provides loans and financing to Italian businesses.",
    bullets: [
      "Worked on a web platform that processes applications for subsidised loans: Java 8 business logic, PL/SQL on Oracle, JSP.",
      "Implemented the litigation management module that the company uses for debt recovery.",
      "Worked directly with business analysts and end users, under tight deadlines and changing requirements.",
    ],
  },
  {
    company: "Anoki",
    role: "Backend Developer",
    location: "Milan",
    locationType: "Full remote",
    period: "Sep 2021 — Jan 2023",
    companyUrl: "https://anoki.it",
    logo: "/portfolio/images/anoki.png",
    description:
      "Backend for two client products: an electronic payments application and a platform for journalists' video content. Hired after my internship here.",
    bullets: [
      "REST APIs in Java 11 and Spring Boot, tested with JUnit 5 and Postman.",
      "Node.js services on AWS: Lambda, Cognito, S3, DynamoDB, MediaConvert.",
      "PostgreSQL, Docker, email delivery with SendGrid and Mailchimp.",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Vrije Universiteit Brussel (VUB)",
    degree: "MSc — Applied Informatics: AI & Data Science",
    period: "2025 — 2027",
    url: "https://www.vub.be/en/studying-vub/all-study-programmes-vub/bachelors-and-masters-programmes-vub/master-applied-informatics-artificial-intelligence-data-science",
    logo: "/portfolio/images/vub.png",
    note: "Option Big Data Technology, as an evening programme next to my job. Thesis in progress at the Software Languages Lab: LLM-assisted repair of policy-as-code violations in Kubernetes manifests.",
  },
  {
    institution: "International Telematic University UNINETTUNO",
    degree: "BSc — Computer Engineering",
    period: "2021 — 2023",
    grade: "94/110",
    url: "https://www.uninettunouniversity.net/en/corso-laurea-ingegneria-informatica.aspx",
    logo: "/portfolio/images/uninettuno.png",
    note: "Completed in about two years while working full time. Thesis on machine-learning algorithms for image recognition and classification with TensorFlow.js. Coursework in algorithms, databases, computer networks, operating systems, software engineering and electronics, on a base of calculus, linear algebra, probability and statistics. Degree legally recognized across the EU by the Italian Ministry of University and Research.",
  },
  {
    institution: "ITS FondazioneJAC (JobsAcademy)",
    degree: "Higher Technical Diploma (EQF 5) — Web Design & Software Development",
    period: "2019 — 2021",
    grade: "97/100",
    url: "https://jac-its.it/en/courses/software-area/",
    logo: "/portfolio/images/jac.png",
    note: "2,000 hours of training, 800 of them in companies.",
  },
  {
    institution: "ITIS Marzoli",
    degree: "IT Expert Diploma",
    period: "2014 — 2019",
    note: "Foundations of programming, electronics, and computer science",
  },
];

export const skillGroups: SkillGroup[] = [
  { category: "Languages", skills: ["Java", "SQL", "Python", "JavaScript"] },
  {
    category: "Frameworks",
    skills: ["Spring Boot", "Hibernate", "Node.js", "Angular"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "ClickHouse", "PostgreSQL", "Oracle", "DynamoDB"],
  },
  {
    category: "Cloud & Infra",
    skills: ["AWS", "Terraform", "Docker", "Kubernetes"],
  },
  { category: "AI", skills: ["LLM APIs", "MCP", "Coding agents"] },
  {
    category: "APIs & Tools",
    skills: ["REST", "OpenAPI", "GraphQL", "Git", "GitHub Actions", "Datadog"],
  },
];

export const projects: Project[] = [
  {
    title: "ClickHouse Cost Optimization",
    description:
      "Cut the compute cost of Soda's ClickHouse analytics database by about half. I wrote a Python tool that changes the sorting keys of production tables while data keeps flowing (chunked copy, catch-up, a check for lost rows before the swap), bounded the heaviest refresh reads and removed one replica per production service. US p99 query latency went from 1.2-2 s to 230-350 ms.",
    technologies: ["ClickHouse", "Python", "SQL", "pytest"],
  },
  {
    title: "Dashboards Backend on ClickHouse",
    description:
      "Backend of Soda's configurable dashboards: an aggregation API (measures by dimension, time grain, top N, filters) over 18 refreshable materialized views. The schema is declared in Java and reconciled when the service starts.",
    technologies: ["Java", "ClickHouse", "Materialized views"],
  },
  {
    title: "Dataset Discovery at Scale",
    description:
      "Redesigned how very large data sources are discovered and onboarded: a hierarchy table, ingestion that writes only the difference, and recursive queries in the in-house SQL builder. The backend used to run out of memory after 6 minutes on 30,000 datasets. It now ingests 50,000 in 5 seconds in a test.",
    technologies: ["Java", "MySQL", "Recursive SQL"],
  },
  {
    title: "LLM-Assisted Repair of Kubernetes Policy Violations",
    description:
      "MSc thesis, in progress. I mine real fix commits from GitHub, replay each broken and fixed manifest through schema validation and Kyverno policies, and will compare how well local and hosted LLMs repair them.",
    technologies: ["Python", "Kubernetes", "Kyverno", "LLM APIs"],
  },
  {
    title: "Traffic Speed Prediction with Spark and Kafka",
    description:
      "VUB course project: a Spark batch and streaming pipeline over real traffic sensor data, with lag features and a Random Forest model (Spark MLlib), fed through Kafka.",
    technologies: ["Scala", "Apache Spark", "Kafka", "MLlib"],
    link: "https://github.com/Lepo00/Big-Data-Processing_Traffic-predictions",
  },
  {
    title: "Machine Learning in the Browser",
    description:
      "BSc thesis: machine-learning algorithms for image recognition and classification that run in the browser with TensorFlow.js (k-NN, regression, MNIST, MobileNet).",
    technologies: ["TensorFlow.js", "JavaScript", "React"],
    link: "https://github.com/Lepo00/image-classification",
  },
];
