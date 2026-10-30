export const portfolioData = {
  personal: {
    name: "Nguyen Trung Kien",
    englishName: "Nguyen Trung Kien",
    role: "Software Engineer",
    secondaryRoles: [
      "Software Engineer",
      ".NET / C# Backend Specialist",
      "Database Query Optimizer",
      "Fullstack & AI Explorer",
      "Hardware IoT Integrator"
    ],
    status: "Available for Software Engineering Roles",
    statusEn: "Open for Opportunities",
    location: "Ho Chi Minh City, Vietnam",
    email: "ng.tr.kien2004@gmail.com",
    phone: "+84 785 624 368",
    github: "https://github.com/TrungKien1601",
    githubUser: "TrungKien1601",
    linkedin: "https://www.linkedin.com/in/trung-ki%C3%AAn-nguy%E1%BB%85n-8b7a72348/",
    linkedinUser: "trung-kien-nguyen-8b7a72348",
    summary: `Software Engineering graduate from Van Lang University with a solid foundation in Object-Oriented Programming (OOP) and high-performance backend systems. Hands-on experience in C#/.NET Core module development, SQL Server database performance tuning, hardware IoT integration, and cloud web services. Driven, proactive, and focused on building robust enterprise solutions.`,
    bioEn: `Software Engineer with strong proficiency in Object-Oriented Programming (OOP) and modern backend systems. Proven experience building enterprise modules, optimizing SQL Server query execution plans, integrating hardware sensors via serial/socket communication, and implementing smart AI applications.`
  },

  stats: [
    { label: "Engineering Education", value: "4+", detail: "Van Lang University (2022 – 2026)" },
    { label: "Production & Applied Systems", value: "3+", detail: "Enterprise, AI & IoT Architectures" },
    { label: "Core Technologies", value: "10+", detail: ".NET, C#, SQL Server, Python, Flutter" },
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
        "Advanced Web Development & REST APIs",
        "Programming Methodologies & Architecture",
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
      role: "Backend Developer",
      period: "Jul 2025 – Sep 2025",
      location: "Ho Chi Minh City, Vietnam",
      type: "Work Experience",
      skills: ["C#", "ASP.NET Core", "SQL Server", "Web Services", "Performance Optimization"],
      highlights: [
        {
          title: "Module Development",
          desc: "Engineered and maintained core landing web service modules and business logic complying with enterprise management standards."
        },
        {
          title: "Database Performance Tuning",
          desc: "Designed optimized SQL Server relational schemas and tuned query execution plans with non-clustered indexes, reducing data latency by ~45%."
        },
        {
          title: "System Reliability",
          desc: "Collaborated with engineering teams to ensure high availability, robust data validation, and sub-second API response times."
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
      skills: ["Python", "PostgreSQL", "Hardware Integration", "Serial Sync", "Data Stream"],
      highlights: [
        {
          title: "Backend Services",
          desc: "Customized data management modules utilizing Python and PostgreSQL tailored for specialized industrial seafood weighing operations."
        },
        {
          title: "Hardware IoT Integration",
          desc: "Engineered real-time serial and socket communication pipelines between electronic weighing hardware units and the PostgreSQL server."
        },
        {
          title: "Stream Optimization",
          desc: "Streamlined data ingestion latency to <150ms, eliminating manual recording errors and boosting field operational throughput."
        }
      ]
    }
  ],

  skills: {
    categories: [
      {
        id: "backend",
        name: "Backend & Database Systems",
        skills: [
          { name: "ASP.NET Core", level: 90, tag: "Primary Stack", icon: "Server" },
          { name: ".NET / C#", level: 92, tag: "Core Architecture", icon: "Code2" },
          { name: "SQL Server", level: 88, tag: "Performance Tuning", icon: "Database" },
          { name: "PostgreSQL", level: 82, tag: "Relational DB", icon: "Database" },
          { name: "MongoDB", level: 80, tag: "NoSQL Database", icon: "Layers" },
          { name: "Node.js & Express", level: 84, tag: "Runtime Services", icon: "Cpu" },
          { name: "RESTful API Design", level: 90, tag: "System Design", icon: "Globe" }
        ]
      },
      {
        id: "languages",
        name: "Programming Languages",
        skills: [
          { name: "C#", level: 92, tag: "Primary", icon: "Code2" },
          { name: "Python", level: 85, tag: "Backend & Systems", icon: "Terminal" },
          { name: "JavaScript / TypeScript", level: 82, tag: "Fullstack", icon: "FileCode" },
          { name: "Dart (Flutter)", level: 80, tag: "Cross-Platform Mobile", icon: "Smartphone" },
          { name: "Java", level: 78, tag: "OOP Principles", icon: "Coffee" }
        ]
      },
      {
        id: "tools",
        name: "DevOps & Engineering Practices",
        skills: [
          { name: "Object-Oriented Programming (OOP)", level: 95, tag: "Core Design", icon: "Box" },
          { name: "Data Structures & Algorithms (DSA)", level: 85, tag: "CS Foundation", icon: "Binary" },
          { name: "Docker", level: 78, tag: "Containerization", icon: "Container" },
          { name: "Git & GitHub", level: 88, tag: "Version Control", icon: "GitBranch" },
          { name: "Postman", level: 90, tag: "API Testing & Docs", icon: "Send" },
          { name: "Clean Architecture & SOLID", level: 85, tag: "Architecture", icon: "Layout" }
        ]
      },
      {
        id: "languages-spoken",
        name: "Languages Spoken",
        skills: [
          { name: "English (IELTS 5.5)", level: 75, tag: "Technical & Working Proficiency", icon: "Languages" },
          { name: "Vietnamese", level: 100, tag: "Native Proficiency", icon: "MessageSquare" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "cooking-recipe-ai",
      title: "AI Cooking Recipe Application",
      subtitle: "Intelligent recipe recommendation system powered by Google Gemini AI",
      period: "Nov 2025 – Feb 2026",
      category: "mobile-ai",
      categoryLabel: "Mobile & AI Integration",
      featured: true,
      github: "https://github.com/TrungKien1601",
      demo: null,
      technologies: ["Flutter", "Dart", "Node.js", "MongoDB", "Google Gemini API", "In-Memory Caching", "REST API"],
      summary: "Smart mobile application allowing users to snap ingredient photos or enter leftover groceries, leveraging Google Gemini Vision AI to instantly analyze and recommend nutritious recipes.",
      problem: "Home cooks frequently struggle to decide what to prepare with residual groceries in their refrigerators, causing unnecessary food waste and budget loss.",
      solution: "Integrated Google Gemini Multimodal Vision API with an in-memory cached Node.js backend, reducing redundant API quota expenses by ~40% and achieving sub-1.2s response times.",
      metrics: [
        { label: "AI Response Latency", value: "< 1.2s via Caching" },
        { label: "Supported Platforms", value: "iOS & Android (Flutter)" },
        { label: "Database Layer", value: "MongoDB Atlas" }
      ],
      highlights: [
        "Integrated Google Gemini Multimodal API for automated visual ingredient recognition and recipe synthesis.",
        "Engineered scalable RESTful APIs with Node.js, MongoDB database schema indexing, and structured data serialization.",
        "Implemented intelligent caching policies to eliminate duplicate external API calls and maximize quota throughput."
      ]
    },
    {
      id: "onedeli-enterprise-api",
      title: "OneDeli Enterprise Web Services & Core APIs",
      subtitle: "High-performance enterprise backend system and SQL query optimization",
      period: "Jul 2025 – Sep 2025",
      category: "dotnet",
      categoryLabel: ".NET / C# & Enterprise",
      featured: true,
      github: "https://github.com/TrungKien1601",
      demo: null,
      technologies: ["C#", "ASP.NET Core", "SQL Server", "Entity Framework Core", "RESTful API", "DevExpress"],
      summary: "Mission-critical backend services and landing APIs developed for Golden Lotus enterprise operations, meeting rigorous security, data integrity, and throughput SLAs.",
      problem: "Growing transaction volumes resulted in sluggish response times and heavy table scan bottlenecks on unindexed database tables.",
      solution: "Applied Clean Architecture in ASP.NET Core, restructured relational SQL queries, and implemented composite non-clustered indexes to slash latency by ~45%.",
      metrics: [
        { label: "SQL Query Tuning", value: "~45% Latency Reduction" },
        { label: "Architecture", value: "ASP.NET Core REST API" },
        { label: "System SLA", value: "High Reliability & Security" }
      ],
      highlights: [
        "Developed and maintained enterprise landing modules executing core domain logic according to system specifications.",
        "Optimized SQL Server queries, designed covering indexes, and fine-tuned execution plans to eliminate table scans.",
        "Implemented cross-cutting security layers, authentication filters, and transactional integrity checks across web services."
      ]
    },
    {
      id: "seafood-iot-sync",
      title: "Real-time Industrial Hardware Sync & Weighing System",
      subtitle: "Direct electronic scale hardware synchronization with PostgreSQL database",
      period: "Jun 2025 – Sep 2025",
      category: "iot-systems",
      categoryLabel: "Hardware IoT & Systems",
      featured: true,
      github: "https://github.com/TrungKien1601",
      demo: null,
      technologies: ["Python", "PostgreSQL", "Serial / Socket Communication", "Hardware Drivers", "Data Stream"],
      summary: "Industrial automation solution syncing physical electronic weight measurements directly into a PostgreSQL database server for seafood export packing lines.",
      problem: "Manual scale data recording was prone to clerical mistakes, weight discrepancies, and significant delays on busy packing lines.",
      solution: "Engineered real-time Python Socket and Serial communication daemons connecting directly to weighing scale hardware, recording millisecond-accurate weights automatically into PostgreSQL.",
      metrics: [
        { label: "Hardware Latency", value: "< 150ms Real-Time" },
        { label: "Clerical Error Rate", value: "~0% Automated Accuracy" },
        { label: "Database Layer", value: "PostgreSQL" }
      ],
      highlights: [
        "Customized high-throughput Python backend modules managing specialized seafood weighing workflows.",
        "Established resilient physical serial/socket communication channels between industrial hardware and backend servers.",
        "Eliminated operator data-entry lag, saving hours of manual reconciliation per factory shift."
      ]
    }
  ]
};
