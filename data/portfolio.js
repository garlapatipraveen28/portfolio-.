export const portfolioData = {
  profile: {
    name: "Praveen Garlapati",
    initials: "PG",
    shortRole: "Full Stack Developer",
    role: "Full Stack Developer",
    headline: "Building end-to-end web applications with React, Node.js, Java & SQL.",
    subheadline:
      "Full Stack Developer with hands-on production experience building end-to-end web applications using React.js, Node.js, Java (Spring Boot), REST APIs, and SQL—shipping features for 500+ active users with 35% faster APIs, 99.8% uptime, and 22% fewer bugs.",
    location: "Hyderabad, India",
    timezone: "IST (UTC+5:30)",
    phone: "+91 9441703122",
    email: "praveengarlapati28@gmail.com",
    availability: "Open to Full Stack Developer roles",
    resumeSummary: {
      experienceYears: "500+ Users",
      projectsShipped: "35% Faster API",
      lighthouseScore: "99.8% Uptime",
      uptime: "80% Coverage",
    },
    socials: [
      {
        name: "GitHub",
        handle: "@garlapatipraveen28",
        url: "https://github.com/garlapatipraveen28",
        icon: "github",
      },
      {
        name: "LinkedIn",
        handle: "in/praveen-garlapati",
        url: "https://www.linkedin.com/in/praveen-garlapati-88133028a",
        icon: "linkedin",
      },
      {
        name: "Email",
        handle: "praveengarlapati28@gmail.com",
        url: "mailto:praveengarlapati28@gmail.com",
        icon: "mail",
      },
    ],
  },

  navLinks: [
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],

  about: {
    eyebrow: "About Me",
    title: "End-to-end full stack engineering from responsive UI to database scale.",
    paragraphs: [
      "I am a Full Stack Developer based in Hyderabad, India, with hands-on production experience building end-to-end web applications using React.js, Node.js, Java (Spring Boot), REST APIs, and SQL.",
      "I am comfortable across the entire stack—from responsive, component-driven user interfaces in React.js, Tailwind CSS, and Bootstrap to secure JWT/RBAC backend services, schema design, SQL indexing, and automated unit & integration testing.",
      "In Agile teams at GiggleZen Technologies, I shipped features serving 500+ active users with measurable gains in API performance (35% faster), endpoint reliability (99.8% uptime), code quality (80% coverage, 22% fewer bugs), and zero-downtime Docker CI/CD releases.",
    ],
    stats: [
      {
        label: "API Speedup",
        value: "35%",
        detail: "Via SQL query & index tuning",
      },
      {
        label: "Endpoint Uptime",
        value: "99.8%",
        detail: "Reliable production services",
      },
      {
        label: "Test Coverage",
        value: "80%",
        detail: "22% fewer production bugs",
      },
      {
        label: "Active Users",
        value: "500+",
        detail: "Across 6 responsive UIs",
      },
    ],
    pillars: [
      {
        title: "Component-Driven Frontend",
        description:
          "Responsive, modular React.js interfaces using Redux Toolkit, Context API, React Router, Tailwind CSS, and Bootstrap across mobile, tablet, and desktop.",
        icon: "layers",
      },
      {
        title: "Secure Backend & SQL Tuning",
        description:
          "Layered RESTful APIs in Node.js, Express.js, and Spring Boot with JWT auth, RBAC, MySQL/PostgreSQL/MongoDB, Redis caching, and SQL indexing.",
        icon: "zap",
      },
      {
        title: "Testing & Cloud Delivery",
        description:
          "Automated testing with Jest, React Testing Library, JUnit, Mockito, and Postman paired with Docker, GitHub Actions CI/CD, AWS (EC2, S3), and Nginx.",
        icon: "cpu",
      },
    ],
  },

  experience: [
    {
      id: "exp-1",
      role: "Software Engineer (Full Stack)",
      company: "GiggleZen Technologies Pvt Ltd",
      location: "Hyderabad, India",
      period: "Dec 2025 — Dec 2026",
      type: "Full Stack",
      summary:
        "Developed and maintained full stack web applications end to end using React.js, Java, MySQL, and REST APIs, serving 500+ active users in production.",
      highlights: [
        "Built 6 production-grade responsive interfaces in React.js, HTML5, CSS3, and Bootstrap, integrated with backend REST services and optimized for mobile, tablet, and desktop.",
        "Designed and implemented secure authentication workflows, backend CRUD services, and API integrations supporting a scalable, layered application architecture.",
        "Optimized backend performance by restructuring SQL queries and introducing database indexing strategies, cutting API response time by 35% and raising endpoint reliability to 99.8% uptime.",
        "Wrote unit and integration tests for backend services, reaching 80% code coverage and reducing the production bug rate by 22% across sprint cycles.",
        "Shipped production releases through CI/CD pipelines and Docker-based environments, enabling zero-downtime deployments and faster release cycles.",
        "Collaborated in Agile sprints with designers and backend engineers, owning features from API contract through UI delivery.",
      ],
      stack: [
        "React.js",
        "Java",
        "Spring Boot",
        "Node.js",
        "MySQL",
        "REST APIs",
        "Bootstrap",
        "Docker",
        "CI/CD",
      ],
    },
  ],

  projects: [
    {
      id: "proj-ecommerce",
      title: "E-Commerce Web Application",
      category: "Frontend / UI",
      tagline: "12-component modular React.js storefront with Context API & lazy routes",
      description:
        "Developed a 12-component React.js e-commerce application with dynamic product filtering, cart management, and Context API state management structured across 5+ feature modules.",
      metrics: [
        { label: "Components", value: "12" },
        { label: "Modules", value: "5+" },
        { label: "Routing", value: "Lazy-Load" },
      ],
      stack: ["React.js", "Context API", "React Router", "Bootstrap", "HTML5", "CSS3"],
      liveUrl: "https://github.com/garlapatipraveen28",
      repoUrl: "https://github.com/garlapatipraveen28",
      accent: "from-emerald-500 via-teal-500 to-cyan-500",
      previewType: "fintech",
      caseStudy: {
        challenge:
          "Managing shared cart and filter state across multi-page e-commerce views without tight component coupling or heavy initial bundle loads.",
        solution:
          "Implemented a reusable, modular architecture with Context API across 5+ feature modules, React Router lazy-loaded routes, and responsive Bootstrap + CSS3 layouts.",
        impact:
          "Improved scalability, reduced component coupling, and delivered a consistent experience across mobile, tablet, and desktop.",
      },
    },
    {
      id: "proj-stream-view",
      title: "Stream View — Content Analytics UI",
      category: "Frontend / UI",
      tagline: "Streaming-platform UI in React.js consuming live REST APIs",
      description:
        "Built a streaming-platform UI in React.js consuming live REST APIs, with dynamic content, category filtering, ratings, and real-time state management.",
      metrics: [
        { label: "Architecture", value: "React.js" },
        { label: "API QA", value: "Postman" },
        { label: "Edge Cases", value: "Handled" },
      ],
      stack: ["React.js", "JavaScript (ES6+)", "REST APIs", "HTML5", "CSS3", "Postman"],
      liveUrl: "https://github.com/garlapatipraveen28",
      repoUrl: "https://github.com/garlapatipraveen28",
      accent: "from-rose-500 via-indigo-500 to-cyan-500",
      previewType: "telemetry",
      caseStudy: {
        challenge:
          "Rendering dynamic media catalogs from live REST endpoints while protecting data integrity against empty states, null values, and loading failures.",
        solution:
          "Built modular React.js components with category filtering, ratings, and real-time state management, validating API endpoints in Postman for payload accuracy.",
        impact:
          "Protected UI-layer data integrity and delivered resilient error, loading, and empty-state feedback across all browsing views.",
      },
    },
    {
      id: "proj-cyber-ml",
      title: "Cybersecurity Threat Detection System",
      category: "AI / ML",
      tagline: "Python ML network traffic anomaly & threat classification engine",
      description:
        "Developed a Python-based system that analyses network traffic patterns and flags anomalies using supervised ML classifiers (Random Forest, SVM).",
      metrics: [
        { label: "Accuracy", value: "92%" },
        { label: "Time Saved", value: "~60%" },
        { label: "Models", value: "RF & SVM" },
      ],
      stack: ["Python", "Scikit-learn", "Pandas", "Random Forest", "SVM"],
      liveUrl: "https://github.com/garlapatipraveen28",
      repoUrl: "https://github.com/garlapatipraveen28",
      accent: "from-violet-500 via-fuchsia-500 to-indigo-500",
      previewType: "designsystem",
      caseStudy: {
        challenge:
          "Manually inspecting high-volume structured security logs to detect malicious network traffic anomalies is slow and error-prone.",
        solution:
          "Built scalable Pandas preprocessing pipelines for structured security logs, tuned Random Forest and SVM models, and implemented automated alert classification for high-severity threats.",
        impact:
          "Achieved 92% detection accuracy on test datasets and reduced manual analysis time by an estimated 60% in prototype testing.",
      },
    },
  ],

  skills: [
    {
      category: "Languages & Frontend",
      description: "Component-driven UI engineering and state management",
      items: [
        { name: "JavaScript (ES6+)", icon: "javascript", level: "Proficient" },
        { name: "TypeScript", icon: "typescript", level: "Proficient" },
        { name: "React.js", icon: "react", level: "Proficient" },
        { name: "Redux Toolkit & Context", icon: "react", level: "Proficient" },
        { name: "React Router", icon: "react", level: "Proficient" },
        { name: "Tailwind CSS", icon: "tailwind", level: "Proficient" },
        { name: "Bootstrap", icon: "bootstrap", level: "Proficient" },
        { name: "HTML5 & CSS3", icon: "html", level: "Proficient" },
      ],
    },
    {
      category: "Backend & Architecture",
      description: "Secure RESTful services, auth, and layered architecture",
      items: [
        { name: "Node.js & Express.js", icon: "nodejs", level: "Proficient" },
        { name: "Java", icon: "java", level: "Proficient" },
        { name: "Spring Boot", icon: "spring", level: "Proficient" },
        { name: "RESTful API Design", icon: "api", level: "Proficient" },
        { name: "JWT Auth & RBAC", icon: "api", level: "Applied" },
        { name: "MVC Architecture", icon: "code", level: "Applied" },
      ],
    },
    {
      category: "Databases & Caching",
      description: "Relational & NoSQL modeling, caching, and query optimization",
      items: [
        { name: "MySQL", icon: "mysql", level: "Proficient" },
        { name: "PostgreSQL", icon: "postgres", level: "Applied" },
        { name: "MongoDB", icon: "mongodb", level: "Applied" },
        { name: "Redis (Caching)", icon: "redis", level: "Applied" },
        { name: "SQL & Schema Design", icon: "sql", level: "Proficient" },
        { name: "Indexing & Query Tuning", icon: "sql", level: "35% Gain" },
      ],
    },
    {
      category: "Testing & QA",
      description: "Automated frontend, backend, and API verification",
      items: [
        { name: "Jest & React Testing Lib", icon: "testing", level: "Applied" },
        { name: "JUnit & Mockito", icon: "testing", level: "Applied" },
        { name: "Postman", icon: "api", level: "Proficient" },
        { name: "Unit & Integration Tests", icon: "testing", level: "80% Cov" },
      ],
    },
    {
      category: "DevOps & Cloud",
      description: "Containerized deployments, cloud infrastructure, and CI/CD",
      items: [
        { name: "Docker", icon: "docker", level: "Proficient" },
        { name: "CI/CD (GitHub Actions)", icon: "cloud", level: "Proficient" },
        { name: "AWS (EC2, S3)", icon: "cloud", level: "Applied" },
        { name: "Nginx & Linux", icon: "code", level: "Applied" },
      ],
    },
    {
      category: "Tools & Core Concepts",
      description: "Engineering workflow, IDEs, and computer science foundations",
      items: [
        { name: "Git & GitHub", icon: "git", level: "Proficient" },
        { name: "VS Code, IntelliJ, Eclipse", icon: "code", level: "Daily" },
        { name: "Jira & Agile/Scrum", icon: "code", level: "Daily" },
        { name: "DSA, OOP & System Design", icon: "code", level: "Strong" },
        { name: "Python", icon: "python", level: "Applied" },
      ],
    },
  ],

  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology – Computer Science Engineering",
      institution: "Sree Dattha Institute of Engineering and Science",
      location: "Hyderabad, India",
      period: "2020 — 2024",
      score: "Computer Science Engineering",
      highlights: [
        "Core coursework and hands-on foundations in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and System Design Fundamentals.",
        "Applied software engineering and ML practices across full stack web applications and Cybersecurity Threat Detection research.",
      ],
    },
    {
      id: "edu-2",
      degree: "Data Analytics Certificate",
      institution: "Deloitte",
      location: "Verified Certification",
      period: "Certification",
      score: "Data Analytics",
      highlights: [
        "Completed Deloitte's Data Analytics certification covering structured data analysis, diagnostic reasoning, and actionable reporting.",
      ],
    },
  ],
};
