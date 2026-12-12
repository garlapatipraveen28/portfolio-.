# 🚀 Developer Portfolio

A modern, responsive **Full Stack Developer Portfolio** built with **Next.js, React, Tailwind CSS, and Framer Motion**.

## ✨ Highlights

- 🎨 Modern responsive UI with Dark/Light mode
- ⚡ Built with Next.js 15 & React 19
- 💼 Showcases experience, projects, skills & education
- 🤖 Interactive **Ask Me** portfolio assistant
- 📩 Functional contact API with validation
- 🔍 SEO optimized with sitemap, robots.txt & structured data
- 🎬 Smooth animations and interactive components
- 📱 Fully responsive across devices

## 🛠️ Tech Stack

**Frontend:** React.js, Next.js, JavaScript, Tailwind CSS, Bootstrap  
**Backend:** Node.js, Express.js, Java, Spring Boot, REST APIs  
**Database:** MySQL, PostgreSQL, MongoDB, Redis  
**Testing:** Jest, React Testing Library, JUnit, Mockito  
**DevOps:** Docker, GitHub Actions, AWS, Nginx


 🏗️ Project Structure
```
portfolio/
│
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.js
│   ├── page.js
│   ├── not-found.js
│   ├── robots.js
│   └── sitemap.js
│
├── components/
│   ├── AboutSection.jsx
│   ├── AmbientBackground.jsx
│   ├── AskMeModal.jsx
│   ├── ContactSection.jsx
│   ├── EducationSection.jsx
│   ├── ExperienceSection.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── MotionPrimitives.jsx
│   ├── Navbar.jsx
│   ├── PortfolioShell.jsx
│   ├── ProjectsSection.jsx
│   ├── ResumeModal.jsx
│   ├── ScrollProgress.jsx
│   ├── SkillIcons.jsx
│   ├── SkillsSection.jsx
│   └── ThemeProvider.jsx
│
├── data/
│   └── portfolio.js
│
├── lib/
│   └── portfolioQA.js
│
├── public/
│   ├── about_me.mp4
│   ├── hero-avatar.jpg
│   ├── hero-avatar-speaking.jpg
│   └── icon.svg
│
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
└── postcss.config.
```

🔐 Environment Variables

The application can use the following environment variable:

NEXT_PUBLIC_SITE_URL=https://your-domain.com

For the optional contact webhook:

CONTACT_WEBHOOK_URL=https://your-webhook-endpoint.com

NEXT_PUBLIC_SITE_URL is used for metadata, sitemap, robots configuration, and structured data.

## 📂 Structure

```text
app/          → Pages & API routes
components/   → Reusable UI components
data/         → Portfolio content
lib/          → Portfolio utilities
public/       → Images & media
```

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

## 👨‍💻 About

**Praveen Garlapati** — Full Stack Developer focused on building scalable, responsive, and production-ready web applications.

> **Build. Learn. Ship. Repeat. 🚀**
