import { portfolioData } from "@/data/portfolio";

/**
 * Generates an accurate answer strictly from Praveen Garlapati's portfolioData
 * and returns both display text and a clean spoken summary for the video avatar.
 */
export function answerPortfolioQuestion(rawQuery) {
  const q = String(rawQuery || "").trim().toLowerCase();
  const { profile, about, experience, projects, education } = portfolioData;
  const exp = experience[0];

  if (!q) {
    return {
      topic: "Welcome",
      answer: `Hi! I'm ${profile.name}, a ${profile.role} based in ${profile.location}. Ask me about my experience at GiggleZen Technologies, full stack skills, projects, education, or contact details.`,
      highlights: ["Experience", "Tech Stack", "Projects", "Contact"],
    };
  }

  // Experience / GiggleZen / Work / Career / Achievements
  if (
    /experienc|work|job|company|gigglezen|intern|career|achiev|uptime|coverage|bug|speedup|35%|99\.8|80%|500\+/.test(
      q
    )
  ) {
    return {
      topic: "Work Experience & Impact",
      answer: `I work as a ${exp.role} at ${exp.company} (${exp.period}). I build end-to-end web apps with React.js, Java, MySQL, and REST APIs serving 500+ active users—delivering 6 responsive UIs, cutting API response times by 35% via SQL indexing, raising endpoint reliability to 99.8% uptime, reaching 80% test coverage (22% fewer bugs), and shipping zero-downtime Docker CI/CD releases.`,
      highlights: ["Dec 2025 – Dec 2026", "500+ Active Users", "35% Faster API", "99.8% Uptime"],
    };
  }

  // Projects / E-commerce / Stream View / Cybersecurity / ML
  if (/project|portfolio|ecommerce|e-commerce|stream|netflix|cyber|threat|ml|machine|python|svm|forest/.test(q)) {
    if (/ecommerce|e-commerce|shop|cart/.test(q)) {
      const p = projects[0];
      return {
        topic: p.title,
        answer: `${p.title}: ${p.description} I built a modular architecture with React Router lazy-loaded routes and responsive Bootstrap & CSS3 layouts across mobile, tablet, and desktop.`,
        highlights: p.stack.slice(0, 4),
      };
    }
    if (/stream|netflix|analytics|postman/.test(q)) {
      const p = projects[1];
      return {
        topic: p.title,
        answer: `${p.title}: ${p.description} I validated API payloads in Postman and handled empty states, null values, and loading failures to protect UI data integrity.`,
        highlights: p.stack.slice(0, 4),
      };
    }
    if (/cyber|threat|ml|machine|python|svm|forest|security/.test(q)) {
      const p = projects[2];
      return {
        topic: p.title,
        answer: `${p.title}: ${p.description} I built Pandas preprocessing pipelines achieving 92% detection accuracy and automated high-severity alert classification, cutting manual analysis time by ~60%.`,
        highlights: ["92% Accuracy", "~60% Time Saved", "Random Forest & SVM"],
      };
    }
    return {
      topic: "Featured Projects",
      answer: `I've built 3 key projects: (1) E-Commerce Web Application (12-component React.js app with Context API & lazy-loaded routes), (2) Stream View Content Analytics UI (React.js streaming UI with live REST APIs & Postman validation), and (3) Cybersecurity Threat Detection System (Python, Scikit-learn, Random Forest & SVM with 92% accuracy).`,
      highlights: ["E-Commerce App", "Stream View UI", "Cybersecurity ML (92%)"],
    };
  }

  // Skills / Tech Stack / Languages / Frontend / Backend / Databases / DevOps
  if (
    /skill|tech|stack|language|react|node|java|spring|sql|mysql|postgres|mongo|redis|docker|aws|tailwind|bootstrap|typescript|javascript|test|jest|junit|nginx/.test(
      q
    )
  ) {
    return {
      topic: "Technical Stack",
      answer: `My core stack spans Frontend (React.js, Redux Toolkit, Context API, React Router, JavaScript ES6+, TypeScript, Tailwind CSS, Bootstrap, HTML5, CSS3), Backend (Node.js, Express.js, Java, Spring Boot, RESTful APIs, JWT Auth, RBAC), Databases (MySQL, PostgreSQL, MongoDB, Redis), Testing (Jest, React Testing Library, JUnit, Mockito, Postman), and DevOps/Cloud (Docker, GitHub Actions CI/CD, AWS EC2 & S3, Nginx, Linux).`,
      highlights: ["React.js & Redux", "Node.js & Spring Boot", "MySQL & PostgreSQL", "Docker & AWS"],
    };
  }

  // Education / Degree / College / Certifications / Deloitte
  if (/educat|degree|college|b\.?tech|university|sree dattha|certif|deloitte|study|graduat/.test(q)) {
    const btech = education[0];
    const cert = education[1];
    return {
      topic: "Education & Certifications",
      answer: `I hold a ${btech.degree} from ${btech.institution}, ${btech.location} (${btech.period}), with strong foundations in DSA, OOP, DBMS, and System Design. I also earned a ${cert.degree} from ${cert.institution}.`,
      highlights: ["B.Tech CSE (2020–2024)", "Sree Dattha Institute", "Deloitte Data Analytics"],
    };
  }

  // Contact / Email / Phone / Hire / Availability / Location / LinkedIn / GitHub
  if (/contact|email|phone|call|reach|hire|avail|role|locat|hyderabad|github|linkedin|social|interview/.test(q)) {
    return {
      topic: "Contact & Availability",
      answer: `I'm based in ${profile.location} and currently ${profile.availability.toLowerCase()}. You can reach me directly at ${profile.email} or ${profile.phone}, or connect via GitHub (garlapatipraveen28) and LinkedIn.`,
      highlights: [profile.email, profile.phone, profile.location],
    };
  }

  // About / Summary / Who are you / Intro
  if (/who|about|yourself|intro|summary|name|praveen|hello|hi|hey/.test(q)) {
    return {
      topic: `About ${profile.name}`,
      answer: `${about.paragraphs[0]} ${about.paragraphs[2]}`,
      highlights: [profile.role, profile.location, "500+ Users Served"],
      videoUrl: "/about_me.mp4",
    };
  }

  // Fallback for general/unrecognized queries
  return {
    topic: "Portfolio Assistant",
    answer: `I'm ${profile.name}, a ${profile.role} experienced in React.js, Node.js, Java (Spring Boot), SQL, Docker, and AWS. Try asking about my experience at GiggleZen, my projects, my tech stack, education, or how to contact me!`,
    highlights: ["Experience", "Projects", "Skills", "Education", "Contact"],
  };
}

