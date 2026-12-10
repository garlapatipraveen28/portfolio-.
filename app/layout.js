import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://praveengarlapati.dev";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    template: `%s | ${portfolioData.profile.name}`,
  },
  description:
    "Developer portfolio of Praveen Garlapati — Full Stack Developer specializing in React.js, Node.js, Java (Spring Boot), REST APIs, MySQL, PostgreSQL, Docker, and AWS.",
  keywords: [
    "Praveen Garlapati",
    "Full Stack Developer",
    "React.js Developer",
    "Node.js",
    "Java Spring Boot",
    "MySQL",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Hyderabad",
  ],
  authors: [{ name: portfolioData.profile.name, url: siteUrl }],
  creator: portfolioData.profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description: portfolioData.profile.subheadline,
    siteName: `${portfolioData.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description: portfolioData.profile.subheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      var useDark = saved ? saved === 'dark' : true;
      if (useDark) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.profile.name,
    jobTitle: portfolioData.profile.role,
    url: siteUrl,
    email: portfolioData.profile.email,
    telephone: portfolioData.profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: portfolioData.profile.socials
      .filter((s) => s.url.startsWith("http"))
      .map((s) => s.url),
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-indigo-500/25">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
