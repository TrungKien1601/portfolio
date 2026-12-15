export const portfolioData = {
  personal: {
    name: "Nguyen Trung Kien",
    englishName: "Nguyen Trung Kien",
    role: "Junior Software Engineer (Node.js / Full-Stack)",
    secondaryRoles: [
      "Junior Software Engineer",
      "Node.js / Full-Stack Developer",
      "TypeScript & ReactJS Engineer",
      "Backend & SQL Optimizer"
    ],
    status: "Available for Junior Software Engineer Roles",
    statusEn: "Open for Opportunities",
    location: "Tan Binh District, Ho Chi Minh City, Vietnam",
    email: "ng.tr.kien2004@gmail.com",
    phone: "(+84) 785 624 368",
    github: "https://github.com/TrungKien1601",
    githubUser: "TrungKien1601",
    linkedin: "https://www.linkedin.com/in/trung-ki%C3%AAn-nguy%E1%BB%85n-8b7a72348/",
    linkedinUser: "trung-kien-nguyen",
    website: "https://trungkien-poforliio.vercel.app",
    summary: `Junior Software Engineer with 7 months of hands-on experience developing and optimizing web applications, RESTful APIs, and database-driven features using Node.js, TypeScript, and ReactJS. Solid foundation in relational/NoSQL data modeling, SQL query optimization, and integrating Generative AI APIs. Eager to contribute clean, maintainable code and grow within an agile engineering team.`,
    bioEn: `Junior Software Engineer with 7 months of hands-on experience developing and optimizing web applications, RESTful APIs, and database-driven features using Node.js, TypeScript, and ReactJS. Solid foundation in relational/NoSQL data modeling, SQL query optimization, and integrating Generative AI APIs. Eager to contribute clean, maintainable code and grow within an agile engineering team.`
  },

  stats: [
    { label: "Hands-On Experience", value: "7 Mos", detail: "Golden Lotus & Valley Campus Sai Gon" },
    { label: "Gemini Vision Accuracy", value: "~80%", detail: "Empirical Ingredient Recognition" },
    { label: "Real-Time Hardware Sync", value: "RS-232", detail: "Automated Scale Capture & Batch Writes" },
    { label: "Software Engineering", value: "B.Eng.", detail: "Van Lang University (2022 – 2026)" }
  ],

  education: [
    {
      institution: "Van Lang University",
      degree: "Bachelor of Engineering in Software Engineering",
      period: "2022 – 2026",
      location: "Ho Chi Minh City",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Advanced Web Programming",
        "Software Engineering Management"
      ]
    }
  ],

  certifications: [
    {
      name: "Software Engineering Essentials",
      issuer: "Coursera",
      date: "Sep. 2025",
      credentialUrl: "https://coursera.org",
      badge: "Verified Certificate"
    }
  ],

  experiences: [
    {
      id: "golden-lotus",
      company: "Golden Lotus",
      role: "Backend Developer (Contract)",
      period: "Jul. 2025 – Sep. 2025",
      location: "Ho Chi Minh City",
      type: "Contract",
      skills: ["RESTful APIs", "SQL Server", "Indexing", "Stored Procedures", "Input Validation", "JSON Optimization"],
      highlights: [
        {
          title: "RESTful APIs & Business Logic",
          desc: "Developed and maintained RESTful APIs and business logic for client-facing landing page modules, optimizing JSON payloads to speed up frontend rendering."
        },
        {
          title: "SQL Server Schema & Query Tuning",
          desc: "Designed relational tables and indexes on SQL Server; refactored joins and stored procedures to improve query execution speed and reduce lock contention."
        },
        {
          title: "Standardized API Contracts",
          desc: "Standardized API request/response contracts with strict input validation and error handling across frontend and backend services."
        }
      ]
    },
    {
      id: "valley-campus",
      company: "Valley Campus Sai Gon",
      role: "Software Developer Intern",
      period: "Mar. 2025 – Jun. 2025",
      location: "Ho Chi Minh City",
      type: "Internship",
      skills: ["Python", "PostgreSQL", "RS-232 / COM Serial", "Batch Write Queries", "Workstation UI", "Automation"],
      highlights: [
        {
          title: "Modular Backend Services",
          desc: "Extended modular backend services using Python and PostgreSQL to automate seafood sorting and inventory tracking workflows."
        },
        {
          title: "Real-Time Serial Communication",
          desc: "Built real-time serial communication scripts (RS-232/COM) to capture, validate, and store live weight data from electronic scales, eliminating manual entry errors."
        },
        {
          title: "UI Refactoring & Batch Query Tuning",
          desc: "Refactored operator workstation UIs and optimized batch write queries to PostgreSQL to maintain smooth performance during peak operational hours."
        }
      ]
    }
  ],

  skills: {
    categories: [
      {
        id: "languages",
        name: "Languages",
        skills: [
          { name: "TypeScript", tag: "Primary", icon: "FileCode" },
          { name: "JavaScript (ES6+)", tag: "Core Web", icon: "Braces" },
          { name: "SQL", tag: "Query & Tuning", icon: "Database" },
          { name: "Python", tag: "Backend / Scripts", icon: "Terminal" },
          { name: "Dart", tag: "Flutter Mobile", icon: "Smartphone" }
        ]
      },
      {
        id: "backend",
        name: "Backend & APIs",
        skills: [
          { name: "Node.js", tag: "Core Runtime", icon: "Server" },
          { name: "Express.js", tag: "Web Framework", icon: "Cpu" },
          { name: "RESTful APIs", tag: "API Design", icon: "Globe" },
          { name: "JWT / Bcrypt Authentication", tag: "Security", icon: "Shield" },
          { name: "MVC Architecture", tag: "Design Pattern", icon: "Box" }
        ]
      },
      {
        id: "frontend",
        name: "Frontend & Mobile",
        skills: [
          { name: "ReactJS", tag: "Web UI", icon: "Layout" },
          { name: "Flutter", tag: "Cross-Platform", icon: "Smartphone" },
          { name: "Tailwind CSS", tag: "Utility Styling", icon: "Layers" },
          { name: "HTML5 / CSS3", tag: "Web Standards", icon: "Code2" }
        ]
      },
      {
        id: "databases",
        name: "Databases & Caching",
        skills: [
          { name: "PostgreSQL", tag: "Relational DB", icon: "Database" },
          { name: "Microsoft SQL Server", tag: "Index & SP Tuning", icon: "Database" },
          { name: "MongoDB", tag: "NoSQL DB", icon: "Layers" },
          { name: "Redis", tag: "Caching", icon: "Zap" },
          { name: "Mongoose", tag: "ODM Modeling", icon: "Binary" }
        ]
      },
      {
        id: "devops",
        name: "DevOps & Tools",
        skills: [
          { name: "Git & GitHub", tag: "Version Control", icon: "GitBranch" },
          { name: "Docker", tag: "Containerization", icon: "Box" },
          { name: "AWS (S3, EC2 Basics)", tag: "Cloud Basics", icon: "Cloud" },
          { name: "Postman", tag: "API Testing", icon: "Send" },
          { name: "CI/CD Basics", tag: "Automation", icon: "CheckCircle2" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "recipe-recognition-app",
      title: "Recipe Recognition & Recommendation App",
      subtitle: "Full-stack mobile application with hybrid MongoDB & Gemini Vision search pipeline",
      period: "Nov. 2025 – Feb. 2026",
      category: "mobile-ai",
      categoryLabel: "Full-Stack Mobile & AI",
      featured: true,
      github: "https://github.com/TrungKien1601/Cooking-Recipes",
      demo: null,
      technologies: ["Node.js", "Express", "MongoDB", "Flutter", "Gemini Vision API", "JWT Auth", "In-Memory Cache"],
      summary: "Full-stack mobile application powered by a modular Node.js/Express REST API (MVC) and Google Gemini Vision API to detect ingredients from user photos and recommend recipes.",
      problem: "External LLM vision calls can be slow and costly when users upload photos or search recurring ingredients repeatedly.",
      solution: "Engineered a hybrid search pipeline prioritizing indexed MongoDB queries before falling back to LLM generation, paired with in-memory and database caching to cut redundant external API calls.",
      metrics: [
        { label: "Vision Detection", value: "~80% Accuracy" },
        { label: "Search Pipeline", value: "Indexed MongoDB + LLM" },
        { label: "API Architecture", value: "MVC & Stateless JWT" }
      ],
      highlights: [
        "Built a full-stack mobile application with a modular Node.js/Express REST API following MVC architecture, centralized error handling, and stateless JWT authentication.",
        "Integrated Google Gemini Vision API to detect ingredients from user-uploaded photos (~80% empirical accuracy) and built a hybrid search pipeline prioritizing indexed MongoDB queries before falling back to LLM generation.",
        "Implemented in-memory and database caching for recurring ingredient lookups, reducing redundant external API calls and improving response latency."
      ]
    },
    {
      id: "mini-warehouse-system",
      title: "Mini Warehouse Management & Order Tracking System",
      subtitle: "Full-stack web application with RBAC, audit logging, and transactional stock safety",
      period: "2026",
      category: "web-fullstack",
      categoryLabel: "Full-Stack Web (TS / ReactJS)",
      featured: true,
      github: "https://github.com/TrungKien1601/Mini-Warehouse-Management-System",
      demo: null,
      technologies: ["Node.js", "TypeScript", "ReactJS", "SQL Server", "RBAC", "Transactions", "Audit Logging"],
      summary: "Inventory and order tracking web platform built with Node.js/TypeScript, ReactJS, and Microsoft SQL Server featuring strict access control and concurrency-safe transactions.",
      problem: "Concurrent order submissions in warehouse operations risk inventory race conditions, overselling stock, and unverified stock mutations without clear audit trails.",
      solution: "Implemented SQL Server transactional order processing to guard concurrent stock updates against race conditions, combined with role-based access control (RBAC) and structured audit logging.",
      metrics: [
        { label: "Concurrency Safety", value: "ACID Transactions" },
        { label: "Security Model", value: "RBAC + Audit Logs" },
        { label: "Full-Stack Core", value: "TS / ReactJS / SQL" }
      ],
      highlights: [
        "Built an inventory and order tracking web application featuring role-based access control (RBAC) and structured audit logging.",
        "Implemented transactional order processing to prevent inventory race conditions during concurrent stock updates."
      ]
    }
  ]
};
