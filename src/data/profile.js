/**
 * Single source of truth for portfolio content (aligned with resume and LinkedIn, Dec 2026).
 */

export const profile = {
  name: "Akash Agarwal",
  headline:
    "Software Engineer · Distributed systems, backend & AI agents · Ex-AWS · M.S. Software Engineering, ASU",
  location: "United States",

  /** Set to an object ({ name, role, foundedMonth, tagline, website }) to show a current-venture card in the hero. */
  startup: null,

  links: {
    phone: "+1-623-281-6287",
    email: "mailto:akashagarwal2908@gmail.com",
    linkedin: "https://linkedin.com/in/akash-agarwal2908",
    github: "https://github.com/Akash-Agarwal-X",
  },

  resume: {
    fileName: "Akash_Agarwal.pdf",
    label: "Download resume",
  },

  highlights: [
    "AWS: launched a real-time service handling 5,000+ updates a minute at sub-200ms p95, and cut compliance investigations from 4+ hours to under 2 minutes",
    "SharedMemory: built an 18-tool MCP server, TypeScript and Python SDKs, and a CLI for AI agent memory",
    "2x hackathon winner: 2nd place at VillageHacks '26 and Innovation Hacks 2.0",
    "ASU SUN Award · M.S. Software Engineering, 3.97 GPA",
  ],

  about: {
    paragraphs: [
      "I'm Akash Agarwal, a software engineer who builds backend and AI systems that stay fast, reliable and cheap at scale. I grew up in Pune, India, and I'm now based in the United States.",
      "At AWS, I designed and launched a real-time time-series service on Kinesis, SQS and DynamoDB. I co-founded SharedMemory, a memory layer for AI agents, and wrote most of its code. At Arizona State University, I turned an LLM-powered research tool from a prototype into a production app, which earned an ASU SUN Award. Today I build agentic LLM workflows at Saayam For All.",
      "Before my M.S., I led a compliance team at Tata Consultancy Services and built test automation at Neova Solutions. I enjoy distributed systems, LLM agents and writing about engineering.",
    ],
    interests: [
      "Exploring new technologies",
      "Writing tech blogs",
      "Hackathons",
      "Playing games",
      "Travelling",
    ],
    quote: "Live, learn, and grow!",
  },

  experience: [
    {
      company: "Saayam For All",
      title: "Software Engineer, GenAI",
      period: "Oct 2026 – Present",
      location: "Remote",
      bullets: [
        "Made help-request triage faster than manual review by building agentic LLM workflows in Python and TypeScript that sort incoming requests and match them to the right resources.",
        "Grounded each match in the nonprofit's own resource data with RAG retrieval, so the workflows recommend real, available help instead of generic answers.",
        "Supported Groq, Claude, OpenAI and Gemini, with guardrails that block unsafe content, enforce output format and hand uncertain cases to a person, verified by tests and evals before each release.",
        "Shipped containerized services on AWS with CI/CD, structured logging and telemetry, and lead design and code reviews in a 100+ member engineering team.",
      ],
    },
    {
      company: "SharedMemory",
      title: "Co-Founder & CEO",
      period: "Nov 2025 – Nov 2026",
      location: "Remote",
      bullets: [
        "Built and published a developer platform for AI agent memory: an 18-tool MCP server, TypeScript and Python SDKs, and a CLI on npm and PyPI, with one-command setup for Claude Desktop, Claude Code, Cursor, VS Code and Windsurf.",
        "Returned relevant memories in ~107 ms median on a production benchmark with a 9-step hybrid retrieval pipeline: Neo4j graph filtering, Qdrant vector search, BM25 keyword matching and 7-signal reranking.",
        "Built a decision engine where an LLM detects contradictions and rules on source authority, recency and domain resolve them, with an audit log, revert and webhooks.",
        "Built 6 connectors (Slack, GitHub, Notion, Linear, Confluence, Google Drive) that feed a Neo4j knowledge graph, and ran 9 services on GKE with async BullMQ pipelines, multi-tenant orgs, scoped API keys and Stripe billing.",
        "Wrote most of the 400+ commits and ~64K lines of TypeScript and Python across the platform and its client libraries.",
      ],
    },
    {
      company: "Arizona State University",
      title: "Web Application Developer (Part-time)",
      period: "Mar 2025 – May 2026",
      location: "Tempe, AZ",
      bullets: [
        "Rebuilt an LLM-powered Data Management & Sharing Plan (DMSP) tool for researchers from a JavaScript proof of concept into a modular full-stack TypeScript app, with local accounts and enterprise CAS and SAML/Shibboleth SSO.",
        "Deployed the DMSP tool to Google Kubernetes Engine with Cloud Build and GitHub Actions CI/CD, earning an ASU SUN Award for turning the prototype into a research framework.",
        "Gave HR live staffing data, instead of a snapshot up to 24 hours old, with a .NET C# REST API on the Azure data warehouse that replaced a nightly CSV export; shipped behind API Management with Swagger docs and Terraform.",
        "Rewrote a legacy PHP API proxy in TypeScript that connects a Perl lab information management system to the iLab cloud service, deployed to GKE.",
        "Used GitHub Copilot and Claude Code to generate Jest and PyTest tests and docs, speeding up the refactor.",
      ],
    },
    {
      company: "Amazon Web Services (AWS)",
      title: "Software Development Engineer Intern",
      period: "May 2025 – Aug 2025",
      location: "Seattle, WA",
      bullets: [
        "Designed and launched to production a real-time time-series tracking service for infrastructure data, ingesting 5,000+ updates per minute through Kinesis and SQS with sub-200ms p95 latency, later used by other internal teams.",
        "Cut monthly storage cost from ~$1,089 to ~$24.75 (~14 TB less data a month) with TTL-based retention and ~97% payload compression, keeping the whole service near $300/month.",
        "Stored billions of ELB state-change records with epoch-based indexing for O(1) writes and sub-millisecond point queries, and eliminated DynamoDB hot partitions by choosing a better partition key.",
        "Built recovery with automated replay and consistency checks, with zero data loss across tested failure and partition scenarios.",
        "Cut average investigation time in ELB compliance tooling from 4+ hours to under 2 minutes, with better fleet observability.",
        "Wrote the design doc and presented it in a design review, then built the Java (Google Guice) web tier and AWS CDK infrastructure: EC2 Auto Scaling behind a load balancer, Route 53, CodePipeline and CodeDeploy.",
        "Confirmed throughput and latency targets before launch with load tests, unit and integration tests, and CloudWatch alarms and dashboards.",
      ],
    },
    {
      company: "Neova Solutions",
      title: "Junior Automation Engineer",
      period: "Apr 2023 – Aug 2024",
      location: "Pune, India",
      bullets: [
        "Automated end-to-end regression testing for enterprise SaaS clients with Cypress and Selenium suites for web apps, extended to iOS with XCUITest.",
        "Built Python automation for backend API tests and ran every suite in Bitbucket Pipelines before each release, with Gatling load tests to find performance bottlenecks.",
        "Set up and managed Kubernetes clusters for test and release environments, and mentored 2 new team members.",
      ],
    },
    {
      company: "Mindlabz Software Solutions",
      title: "Full-stack Developer Intern",
      period: "Dec 2022 – May 2023",
      location: "Pune, India",
      bullets: [
        "Built front-end and back-end features for an R&D data logger platform that collected device data for analytics.",
      ],
    },
    {
      company: "Tata Consultancy Services (TCS)",
      title: "System Engineer",
      period: "Jun 2021 – Aug 2022",
      location: "Pune, India",
      bullets: [
        "Led a 5–6 member compliance team supporting 8–10 enterprise clients in aviation and healthcare.",
        "Brought 1,000+ Linux and enterprise machines into security compliance within a 2-week deadline with Bash and CMD scripts for silent, unattended rollout.",
        "Closed 1,000+ compliance tickets (~100 a day) with a one-ticket-per-machine workflow, and built patch-compliance reports and dashboards for clients.",
        "Resolved L2/L3 production incidents for client systems; received the TCS Excellence Award for the rollout.",
      ],
    },
  ],

  education: [
    {
      school: "Arizona State University",
      degree: "M.S., Software Engineering",
      detail: "GPA 3.97 / 4.0 · May 2026",
      location: "Tempe, AZ",
    },
    {
      school: "Savitribai Phule Pune University",
      degree: "M.S., Computer Science",
      detail: "Completed while working full-time · 2023",
      location: "Pune, India",
    },
    {
      school: "Savitribai Phule Pune University",
      degree: "B.S., Computer Science",
      detail: "First Class with Distinction · 2021",
      location: "Pune, India",
    },
  ],

  recognition: {
    academicScores: [
      {
        label: "M.S., Software Engineering",
        issuer: "Arizona State University",
        value: "3.97 / 4.0 GPA",
        note: "Tempe, AZ · May 2026",
      },
    ],
    awards: [
      {
        title: "2nd place, VillageHacks '26 (AutoDB track)",
        year: "2026",
        description:
          "Reductoken: a shared memory layer for AI agents, built in 24 hours among 600+ participants.",
        link: {
          label: "View on GitHub",
          href: "https://github.com/Akash-Agarwal-X/Reductoken",
        },
      },
      {
        title: "2nd place, Innovation Hacks 2.0 (Anton Rx track)",
        year: "2026",
        description:
          "RxRefactor: a RAG system for medical drug policies; 2nd of 36 teams in the track.",
        link: {
          label: "View on Devpost",
          href: "https://devpost.com/software/rxrefactor",
        },
      },
      {
        title: "ASU SUN Award",
        issuer: "Arizona State University",
        year: "2025",
        description:
          "For turning a prototype AI tool into a research data management framework used at ASU.",
      },
      {
        title: "Excellence Award",
        issuer: "Tata Consultancy Services",
        year: "2022",
        description:
          "For delivering security compliance across 1,000+ machines within a 2-week deadline.",
      },
    ],
    openSource: [
      {
        title: "SharedMemory MCP server",
        href: "https://github.com/sharedmemoryai/mcp-server",
        description:
          "18-tool MCP server that gives Claude, Cursor, VS Code and Windsurf long-term memory, with one-command setup.",
      },
      {
        title: "SharedMemory TypeScript SDK",
        href: "https://github.com/sharedmemoryai/sdk",
        description: "TypeScript client library for the SharedMemory API.",
      },
      {
        title: "SharedMemory Python SDK",
        href: "https://github.com/sharedmemoryai/python-sdk",
        description: "Python client library with sync and async clients.",
      },
      {
        title: "SharedMemory CLI",
        href: "https://github.com/sharedmemoryai/cli",
        description: "Manage AI agent memory from the terminal.",
      },
      {
        title: "MACE (Multi-Agent Coordination Engine)",
        href: "https://github.com/Akash-Agarwal-X/SER594-Team25-MACE-Multi_Agent_Coordination_Engine",
        description:
          "Team of four. I built the orchestrator and LangGraph integration that routes tasks across agents through shared memory.",
      },
    ],
  },

  skills: {
    languages: ["Java", "Python", "TypeScript", "JavaScript", "Go", "Rust", "C#", "C++", "SQL", "Bash"],
    backend: [
      "Distributed systems",
      "REST",
      "gRPC",
      "GraphQL",
      "WebSockets",
      "Apache Kafka",
      "Apache Flink",
      "Apache Airflow",
      "Event-driven architecture",
      "Node.js",
      "Express",
      "FastAPI",
      ".NET",
      "Spring Boot",
      "Google Guice",
    ],
    cloud: [
      "AWS",
      "Kinesis",
      "SQS",
      "DynamoDB",
      "EC2",
      "Auto Scaling",
      "Route 53",
      "AWS CDK",
      "CodeDeploy",
      "CloudWatch",
      "GCP",
      "GKE",
      "Cloud Build",
      "Azure",
      "Kubernetes",
      "Docker",
      "Terraform",
      "GitHub Actions",
    ],
    data: ["ClickHouse", "Apache Iceberg", "PostgreSQL", "DynamoDB", "Redis", "BullMQ", "Neo4j", "Qdrant", "FAISS", "pgvector", "Observability"],
    quality: ["Jest", "PyTest", "Cypress", "Selenium", "XCUITest", "Gatling", "React", "Next.js"],
    aiAssist: [
      "LLM agents",
      "RAG",
      "Model Context Protocol (MCP)",
      "LangGraph",
      "Embeddings",
      "Guardrails & evals",
      "Claude Code",
      "GitHub Copilot",
      "Cursor",
    ],
  },

  projects: [
    {
      name: "Real-Time Analytics Pipeline",
      badge: "Personal project · rebuilt Dec 2026",
      period: "Mar 2026 · rebuilt Dec 2026",
      tech: ["Kafka", "Apache Flink", "ClickHouse", "Apache Iceberg", "Airflow", "Docker"],
      description:
        "Streaming analytics for service traffic, latency and errors: Kafka feeds Flink SQL 1-minute windows with a 30-second watermark, ClickHouse serves queries from compressed columnar tables, Iceberg keeps raw history, and an hourly Airflow backfill recomputes metrics so late events are counted. Includes a ClickHouse vs PostgreSQL benchmark.",
      links: [{ label: "GitHub repo", href: "https://github.com/Akash-Agarwal-X/realtime-analytics-pipeline" }],
    },
    {
      name: "Reductoken",
      badge: "2nd place · VillageHacks '26 (AutoDB track)",
      period: "Mar 2026",
      tech: ["AI agents", "MCP", "pgvector", "BM25", "Groq"],
      description:
        "A shared memory layer that stops AI agents re-processing the same context, built in 24 hours. Cut redundant agent overhead by ~77% in our demo with hybrid retrieval (pgvector, BM25, cross-encoder reranking), TOON serialization (40–60% smaller than JSON) and a 14-tool MCP server.",
      links: [{ label: "GitHub repo", href: "https://github.com/Akash-Agarwal-X/Reductoken" }],
    },
    {
      name: "RxRefactor",
      badge: "2nd place · Innovation Hacks 2.0 (Anton Rx track)",
      period: "Mar 2026",
      tech: ["RAG", "GCP", "Knowledge graph", "Healthcare data"],
      description:
        "A RAG system that turns unstructured medical drug-policy PDFs into structured, comparable data: 55 plans across 5 major payers with millisecond responses, change detection and side-by-side payer comparison.",
      links: [
        { label: "GitHub repo", href: "https://github.com/Akash-Agarwal-X/FourBytes-RxRefactor" },
        { label: "Devpost", href: "https://devpost.com/software/rxrefactor" },
      ],
    },
    {
      name: "MACE (Multi-Agent Coordination Engine)",
      badge: "Team of 4 · SER 594 (ASU)",
      period: "Jan 2026 – May 2026",
      tech: ["Python", "LangGraph", "FastAPI", "FAISS", "React"],
      description:
        "An orchestrator that parses requests with an LLM, routes subtasks to specialized agents, detects conflicts (duplicate work, dependency violations, resource clashes) and coordinates through shared memory. I built the orchestrator and the LangGraph integration.",
      links: [
        {
          label: "GitHub repo",
          href: "https://github.com/Akash-Agarwal-X/SER594-Team25-MACE-Multi_Agent_Coordination_Engine",
        },
      ],
    },
    {
      name: "Assessment AI",
      badge: "ASU capstone for MyEdMaster · Team of 6",
      period: "May 2026",
      tech: ["LLMs", "EdTech", "Tutoring"],
      description:
        "An AI assessment and tutoring platform that uses the FSPR framework (Facts, Strategies, Procedures, Rationales) to find where a student's understanding breaks down, with question-level feedback, a learning path and a tutor chat. Shown at the ASU Innovation Showcase.",
      links: [],
    },
  ],

  /** Peer-reviewed papers (ported from your previous portfolio — IRJET). */
  publications: [
    {
      title: "Understanding the Nature of Consciousness with AI",
      subtitle: "IRJET · Volume 10, Issue 8 · 2023",
      image: "/media/publication-consciousness-ai.jpeg",
      description:
        "Explores how AI can sharpen our framing of consciousness: modeling self-awareness-style dynamics, interpreting neural correlates from data, and designing human–machine probes that constrain theories of mind.",
      link: {
        label: "View publication (PDF)",
        href: "https://www.irjet.net/archives/V10/i8/IRJET-V10I8149.pdf",
      },
    },
    {
      title: "AI-Enabled Black Hole Detection and Deflection",
      subtitle: "IRJET · Volume 10, Issue 9 · 2023",
      image: "/media/publication-black-hole-ai.jpeg",
      description:
        "Reviews detection signals for black-hole-scale physics plus how AI-assisted inference and simulation can sift gravitational-wave style observations and stress-test mitigation strategies.",
      link: {
        label: "View publication (PDF)",
        href: "https://www.irjet.net/archives/V10/i9/IRJET-V10I924.pdf",
      },
    },
  ],

  /** Long-form engineering writing. */
  blogs: [
    {
      title: "Leveraging AI to Automate Test Case Generation with Playwright",
      subtitle: "Neova Solutions · May 2024",
      image: "/media/playwright-testing-blog.jpeg",
      description:
        "How AI-assisted workflows pair with Microsoft's Playwright to generate richer regression suites faster — turning flaky manual scripting into prioritized, repeatable coverage backed by deterministic automation primitives.",
      link: {
        label: "Read on Neova Solutions",
        href: "https://www.neovasolutions.com/2024/05/23/leveraging-ai-to-automate-test-case-generation-with-playwright/",
      },
    },
  ],
};
