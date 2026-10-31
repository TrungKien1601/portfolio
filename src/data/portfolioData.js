export const portfolioData = {
  personal: {
    name: "Nguyen Trung Kien",
    englishName: "Nguyen Trung Kien",
    role: "Fullstack Developer",
    secondaryRoles: [
      "Fullstack Developer",
      "React & .NET Specialist",
      "Fullstack Software Engineer",
      "Cloud & API Architect"
    ],
    status: "Available for Fullstack Engineering Roles",
    statusEn: "Open for Opportunities",
    location: "Ho Chi Minh City, Vietnam",
    email: "ng.tr.kien2004@gmail.com",
    phone: "+84 785 624 368",
    github: "https://github.com/TrungKien1601",
    githubUser: "TrungKien1601",
    linkedin: "https://linkedin.com/in/trung-kien-nguyen-8b7a72348",
    linkedinUser: "trung-kien-nguyen-8b7a72348",
    summary: `Fullstack Developer graduated from Van Lang University with a comprehensive foundation in modern frontend architectures (React, TypeScript) and high-performance backend systems (C# / .NET Core, Node.js). Experienced in end-to-end product delivery, responsive UI/UX engineering, RESTful API design, database query optimization (SQL Server/PostgreSQL), and cloud integration.`,
    bioEn: `Fullstack Developer specializing in architecting end-to-end web applications. Bridging modern, accessible frontend interfaces (React, TypeScript, CSS Architecture) with robust, scalable backend microservices (.NET / C#, Node.js, SQL Server), with proven experience in real-time IoT hardware sync and generative AI integration.`
  },

  stats: [
    { label: "Engineering Education", value: "4+", detail: "Van Lang University (2022 – 2026)" },
    { label: "Fullstack Architectures", value: "3+", detail: "React, .NET, Node.js & Cloud" },
    { label: "Core Technologies", value: "12+", detail: "React, TS, .NET, SQL, Python, Docker" },
    { label: "English Proficiency", value: "IELTS 5.5", detail: "Technical Documentation & Working Specs" }
  ],

  education: [
    {
      institution: "Van Lang University",
      degree: "Bachelor of Science in Software Engineering",
      period: "2022 – 2026",
      location: "Ho Chi Minh City, Vietnam",
      coursework: [
        "Data Structures and Algorithms (DSA)",
        "Object-Oriented Programming (OOP)",
        "Advanced Web Development & Client-Server Systems",
        "Frontend Engineering & UI/UX Principles",
        "Software Engineering Project Management"
      ]
    }
  ],

  certifications: [
    {
      name: "Software Engineering Essentials",
      issuer: "Coursera",
      date: "Sep 2025",
      credentialUrl: "https://coursera.org",
      badge: "Verified Certificate"
    }
  ],

  experiences: [
    {
      id: "golden-lotus",
      company: "Golden Lotus",
      role: "Fullstack Software Developer",
      period: "Jul 2025 – Sep 2025",
      location: "Ho Chi Minh City, Vietnam",
      type: "Work Experience",
      skills: ["React", "JavaScript", "C#", "ASP.NET Core", "SQL Server", "RESTful APIs", "Performance Tuning"],
      highlights: [
        {
          title: "End-to-End Feature Delivery",
          desc: "Engineered responsive landing web interfaces integrated seamlessly with ASP.NET Core backend services, handling core enterprise business logic."
        },
        {
          title: "Database Performance Tuning",
          desc: "Designed optimized relational schemas in SQL Server and tuned query execution plans with covering non-clustered indexes, cutting data response times by ~45%."
        },
        {
          title: "System Integration & Security",
          desc: "Implemented secure RESTful API endpoints, cross-cutting JWT validation, and client-side error handling ensuring smooth end-to-end user experiences."
        }
      ]
    },
    {
      id: "valley-campus",
      company: "Valley Campus Saigon",
      role: "Software Engineering Intern",
      period: "Jun 2025 – Sep 2025",
      location: "Ho Chi Minh City, Vietnam",
      type: "Internship",
      skills: ["Python", "PostgreSQL", "Fullstack Systems", "Hardware Integration", "Real-time Streams"],
      highlights: [
        {
          title: "Client-Server Architecture",
          desc: "Developed fullstack data visualization modules and backend ingestion pipelines using Python and PostgreSQL for industrial seafood processing."
        },
        {
          title: "Hardware IoT Integration",
          desc: "Engineered real-time socket and serial pipelines between physical weighing scales and database servers, reducing latency to <150ms."
        },
        {
          title: "Operator Workflow Optimization",
          desc: "Automated manual data logging through live web feeds, eliminating human transcription errors and increasing shift throughput."
        }
      ]
    }
  ],

  skills: {
    categories: [
      {
        id: "frontend",
        name: "Frontend Development",
        skills: [
          { name: "React.js", level: 90, tag: "Primary UI", icon: "Layout" },
          { name: "TypeScript / JavaScript", level: 88, tag: "Type-Safe", icon: "FileCode" },
          { name: "Modern CSS / Styling", level: 88, tag: "Responsive UI", icon: "Layers" },
          { name: "HTML5 / Web APIs", level: 92, tag: "Semantic Core", icon: "Globe" },
          { name: "Vite & Modern Tooling", level: 86, tag: "Build Systems", icon: "Cpu" },
          { name: "Flutter (Cross-Platform Mobile)", level: 80, tag: "Mobile Client", icon: "Smartphone" }
        ]
      },
      {
        id: "backend",
        name: "Backend & Server Architecture",
        skills: [
          { name: "ASP.NET Core (.NET 6)", level: 92, tag: "Core Stack", icon: "Server" },
          { name: "C#", level: 92, tag: "Primary Lang", icon: "Code2" },
          { name: "Node.js & Express", level: 85, tag: "API Runtime", icon: "Cpu" },
          { name: "RESTful API Architecture", level: 92, tag: "System Design", icon: "Globe" },
          { name: "Python", level: 85, tag: "Services & Data", icon: "Terminal" },
          { name: "Clean Architecture & OOP", level: 95, tag: "Pattern Design", icon: "Box" }
        ]
      },
      {
        id: "database",
        name: "Databases & Performance",
        skills: [
          { name: "SQL Server", level: 90, tag: "Index Tuning", icon: "Database" },
          { name: "PostgreSQL", level: 85, tag: "Relational DB", icon: "Database" },
          { name: "MongoDB", level: 82, tag: "NoSQL DB", icon: "Layers" },
          { name: "In-Memory Caching", level: 88, tag: "Latency Reduction", icon: "Zap" },
          { name: "Entity Framework Core", level: 88, tag: "ORM Modeling", icon: "Binary" }
        ]
      },
      {
        id: "tools",
        name: "DevOps & Engineering Practices",
        skills: [
          { name: "Git & GitHub", level: 90, tag: "VCS & Workflows", icon: "GitBranch" },
          { name: "Docker & Containers", level: 80, tag: "Containerization", icon: "Box" },
          { name: "Postman", level: 90, tag: "API Testing & Docs", icon: "Send" },
          { name: "Data Structures & Algorithms", level: 85, tag: "CS Foundation", icon: "Binary" },
          { name: "Agile & CI/CD Practices", level: 82, tag: "Methodology", icon: "CheckCircle2" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "cooking-recipe-ai",
      title: "AI Cooking Recipe Platform",
      subtitle: "Fullstack smart recipe recommendation platform powered by Google Gemini AI",
      period: "Nov 2025 – Feb 2026",
      category: "mobile-ai",
      categoryLabel: "Fullstack Mobile & AI",
      featured: true,
      github: "https://github.com/TrungKien1601",
      demo: null,
      technologies: ["React", "Flutter", "Node.js", "MongoDB", "Google Gemini Vision API", "In-Memory Cache", "REST APIs"],
      summary: "End-to-end smart cooking application allowing users to photograph grocery ingredients, leveraging Google Gemini Vision AI to instantly formulate tailored, nutritional recipes.",
      problem: "Users struggle to create balanced meals with leftover groceries, causing food spoilage and inefficient shopping habits.",
      solution: "Engineered an intuitive client interface integrated with an in-memory cached Node.js backend and Gemini Multimodal AI, slashing API quota costs by ~40% and delivering responses in <1.2s.",
      metrics: [
        { label: "End-to-End Latency", value: "< 1.2s via Caching" },
        { label: "Client Platforms", value: "Mobile (Flutter) & Web" },
        { label: "Database Layer", value: "MongoDB Atlas" }
      ],
      highlights: [
        "Crafted interactive client interfaces with real-time feedback, reactive camera upload, and dietary preference filters.",
        "Engineered scalable Node.js RESTful microservices, MongoDB schema indexing, and structured payload serialization.",
        "Implemented intelligent caching policies to minimize repetitive third-party AI requests and maximize user throughput."
      ]
    },
    {
      id: "onedeli-enterprise-api",
      title: "OneDeli Enterprise Web Platform & Services",
      subtitle: "Fullstack enterprise landing application and high-throughput backend system",
      period: "Jul 2025 – Sep 2025",
      category: "dotnet",
      categoryLabel: "Fullstack .NET & React",
      featured: true,
      github: "https://github.com/TrungKien1601",
      demo: null,
      technologies: ["React", "TypeScript", "ASP.NET Core", "C#", "SQL Server", "Entity Framework Core", "RESTful API"],
      summary: "Fullstack enterprise application developed for Golden Lotus commercial operations, marrying responsive, accessible frontend layouts with hardened ASP.NET Core services.",
      problem: "Heavy transactional query loads on unindexed database tables caused sluggish client page loads and degraded user satisfaction.",
      solution: "Refactored web presentation layers and implemented ASP.NET Core Clean Architecture with composite non-clustered indexes on SQL Server, reducing page load latency by ~45%.",
      metrics: [
        { label: "Fullstack Latency", value: "~45% Faster Loading" },
        { label: "Architecture", value: "React + ASP.NET Core" },
        { label: "System SLA", value: "High Reliability & Security" }
      ],
      highlights: [
        "Constructed intuitive, component-driven web interfaces ensuring cross-device consistency and swift rendering.",
        "Architected ASP.NET Core REST APIs following Clean Architecture principles, Dependency Injection, and DTO validations.",
        "Tuned database execution plans with covering indexes on SQL Server, eliminating full table scans across enterprise queries."
      ]
    },
    {
      id: "seafood-iot-sync",
      title: "Real-time Industrial Hardware & Monitoring Dashboard",
      subtitle: "Fullstack IoT monitoring dashboard with live serial hardware synchronization",
      period: "Jun 2025 – Sep 2025",
      category: "iot-systems",
      categoryLabel: "Fullstack Systems & IoT",
      featured: true,
      github: "https://github.com/TrungKien1601",
      demo: null,
      technologies: ["React Dashboard", "Python", "PostgreSQL", "WebSockets / Sockets", "Hardware Drivers", "Data Stream"],
      summary: "End-to-end industrial automation and monitoring system syncing physical electronic weight scales directly to a live web dashboard and PostgreSQL database.",
      problem: "Manual scale data recording was prone to clerical errors, weight discrepancies, and factory floor bottlenecks.",
      solution: "Engineered real-time serial hardware drivers in Python combined with a live web interface and PostgreSQL storage, achieving millisecond-accurate tracking.",
      metrics: [
        { label: "Real-time Latency", value: "< 150ms End-to-End" },
        { label: "Clerical Error Rate", value: "~0% Automated Accuracy" },
        { label: "Database Layer", value: "PostgreSQL" }
      ],
      highlights: [
        "Created an operator-friendly live monitoring web dashboard displaying live sensor feeds and status indicators.",
        "Built resilient serial/socket daemons bridging factory hardware devices directly into PostgreSQL.",
        "Eliminated operator data-entry delays, saving hours of manual reconciliation per factory shift."
      ]
    }
  ]
};
