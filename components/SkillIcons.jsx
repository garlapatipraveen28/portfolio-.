export function SkillIcon({ name, className = "w-5 h-5" }) {
  switch (name) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" className="stroke-current" strokeWidth="1.7" />
          <path
            d="M8.5 16V8.5L17 18.5M15.5 8.5V13"
            className="stroke-current"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#06b6d4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#06b6d4" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#06b6d4"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#06b6d4"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#FACC15" fillOpacity="0.2" stroke="#EAB308" strokeWidth="1.6" />
          <path
            d="M10.5 10.5V15.5C10.5 16.6 9.7 17.2 8.7 17.2C8 17.2 7.5 16.9 7.2 16.4M16.8 11.4C16.3 10.7 15.6 10.5 14.9 10.5C13.8 10.5 13.1 11.1 13.1 12C13.1 13 13.8 13.3 15 13.7C16.1 14 16.9 14.4 16.9 15.5C16.9 16.6 16 17.2 14.8 17.2C13.8 17.2 13.1 16.8 12.6 16.1"
            stroke="#EAB308"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#3B82F6" fillOpacity="0.18" stroke="#3B82F6" strokeWidth="1.6" />
          <path
            d="M7.5 11H12M9.75 11V17M17 11.5C16.5 11 15.8 10.8 15.1 10.8C14.1 10.8 13.4 11.3 13.4 12.1C13.4 13 14.2 13.3 15.2 13.6C16.2 13.9 17 14.3 17 15.3C17 16.3 16.1 17 15 17C14.1 17 13.4 16.6 13 16"
            stroke="#3B82F6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 10.5C7.3 7.5 9.2 6 12 6C15.6 6 16.3 8.7 18.2 9.2C19.5 9.5 20.6 9 21.5 8C20.7 11 18.8 12.5 16 12.5C12.4 12.5 11.7 9.8 9.8 9.3C8.5 9 7.4 9.5 6.5 10.5ZM2.5 16C3.3 13 5.2 11.5 8 11.5C11.6 11.5 12.3 14.2 14.2 14.7C15.5 15 16.6 14.5 17.5 13.5C16.7 16.5 14.8 18 12 18C8.4 18 7.7 15.3 5.8 14.8C4.5 14.5 3.4 15 2.5 16Z"
            fill="#06b6d4"
          />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 3.5H19V9.5H12L5 3.5ZM5 9.5H12L19 15.5H5V9.5ZM5 15.5H12V21L5 15.5Z"
            stroke="#8b5cf6"
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="#8b5cf6"
            fillOpacity="0.16"
          />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 3.5H19.5L18.1 18.5L12 20.5L5.9 18.5L4.5 3.5Z"
            stroke="#F97316"
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="#F97316"
            fillOpacity="0.14"
          />
          <path
            d="M8.5 8H15.5L15.3 10.5H9L9.2 13H15L14.6 16.5L12 17.3L9.4 16.5L9.2 14.8"
            stroke="#F97316"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 3.5H19.5L18.1 18.5L12 20.5L5.9 18.5L4.5 3.5Z"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="#38BDF8"
            fillOpacity="0.14"
          />
          <path
            d="M8.5 8H15.5L15 12H9.5M15 12L14.6 16.5L12 17.3L9.4 16.5L9.2 14.8"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
            stroke="#22C55E"
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="#22C55E"
            fillOpacity="0.14"
          />
          <path
            d="M9.5 14.5V9.5L14.5 14.5V9.5"
            stroke="#22C55E"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3.5" className="stroke-current" strokeWidth="1.6" />
          <path
            d="M7.5 12H11.5M7.5 9.5H11.5M7.5 14.5H11.5M14 9.5L17.5 14.5M17.5 9.5L14 14.5"
            className="stroke-current"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "graphql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            stroke="#EC4899"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="12,3 20,16.5 4,16.5"
            stroke="#EC4899"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="3" r="1.4" fill="#EC4899" />
          <circle cx="20" cy="7.5" r="1.4" fill="#EC4899" />
          <circle cx="20" cy="16.5" r="1.4" fill="#EC4899" />
          <circle cx="12" cy="21" r="1.4" fill="#EC4899" />
          <circle cx="4" cy="16.5" r="1.4" fill="#EC4899" />
          <circle cx="4" cy="7.5" r="1.4" fill="#EC4899" />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#60A5FA" strokeWidth="1.7" />
          <path
            d="M5 6.5V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V6.5M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12"
            stroke="#60A5FA"
            strokeWidth="1.7"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12 2.5 17.5 7.5 17.5 13C17.5 16.8 14.8 19.2 12 20.5C9.2 19.2 6.5 16.8 6.5 13C6.5 7.5 12 2.5 12 2.5Z"
            stroke="#10B981"
            strokeWidth="1.7"
            fill="#10B981"
            fillOpacity="0.16"
          />
          <path d="M12 7V21.5" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 9L12 5L20 9L12 13L4 9Z"
            stroke="#EF4444"
            strokeWidth="1.6"
            fill="#EF4444"
            fillOpacity="0.15"
            strokeLinejoin="round"
          />
          <path
            d="M4 13L12 17L20 13M4 17L12 21L20 17"
            stroke="#EF4444"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="8" width="3" height="3" rx="0.5" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="10" y="8" width="3" height="3" rx="0.5" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="10" y="4" width="3" height="3" rx="0.5" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="14" y="8" width="3" height="3" rx="0.5" stroke="#38BDF8" strokeWidth="1.5" />
          <path
            d="M3 13H19C20.5 13 21.5 12 21.5 10.5C20.5 10.5 19.5 11 19 11.5C19 15.5 16.5 19 11.5 19C6.5 19 3 16 3 13Z"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="#F97316" strokeWidth="1.7" />
          <circle cx="7" cy="18" r="2.2" stroke="#F97316" strokeWidth="1.7" />
          <circle cx="17" cy="9" r="2.2" stroke="#F97316" strokeWidth="1.7" />
          <path
            d="M7 8.5V15.5M7 15.5C7 12 17 13 17 11.2"
            stroke="#F97316"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 3.5H12V9.5H9C7.3 9.5 6 8.2 6 6.5C6 4.8 7.3 3.5 9 3.5Z"
            stroke="#F43F5E"
            strokeWidth="1.6"
          />
          <path
            d="M12 3.5H15C16.7 3.5 18 4.8 18 6.5C18 8.2 16.7 9.5 15 9.5H12V3.5Z"
            stroke="#A855F7"
            strokeWidth="1.6"
          />
          <path
            d="M9 9.5H12V15.5H9C7.3 15.5 6 14.2 6 12.5C6 10.8 7.3 9.5 9 9.5Z"
            stroke="#8B5CF6"
            strokeWidth="1.6"
          />
          <path
            d="M9 15.5H12V18.5C12 20.2 10.7 21.5 9 21.5C7.3 21.5 6 20.2 6 18.5C6 16.8 7.3 15.5 9 15.5Z"
            stroke="#10B981"
            strokeWidth="1.6"
          />
          <circle cx="15" cy="12.5" r="3" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3.5" width="18" height="17" rx="4" stroke="#8B5CF6" strokeWidth="1.7" fill="#8B5CF6" fillOpacity="0.16" />
          <path d="M9 8H13.2C14.8 8 15.8 8.8 15.8 10.1C15.8 11.1 15.1 11.8 14.1 12C15.3 12.2 16.1 13 16.1 14.2C16.1 15.6 15 16.5 13.3 16.5H9V8ZM11 11.4H12.9C13.6 11.4 14 11 14 10.4C14 9.8 13.6 9.5 12.9 9.5H11V11.4ZM11 15H13.1C13.9 15 14.3 14.6 14.3 13.9C14.3 13.2 13.9 12.8 13.1 12.8H11V15Z" fill="#8B5CF6" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 14H16.5C16.5 17 14.5 19 11.75 19C9 19 7 17 7 14Z" stroke="#F97316" strokeWidth="1.7" fill="#F97316" fillOpacity="0.14" />
          <path d="M16.5 14.5H18C19.1 14.5 19.8 15.2 19.8 16.1C19.8 17 19.1 17.7 18 17.7H15.8" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10 10.5C10 9 11.5 8.5 11.5 7C11.5 5.8 10.5 5 10.5 5M13.5 10.5C13.5 9.2 14.8 8.7 14.8 7.4C14.8 6.3 13.8 5.5 13.8 5.5" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "sql":
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#0EA5E9" strokeWidth="1.7" />
          <path d="M5 6.5V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V6.5M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12" stroke="#0EA5E9" strokeWidth="1.7" />
        </svg>
      );
    case "spring":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#22C55E" strokeWidth="1.7" fill="#22C55E" fillOpacity="0.12" />
          <path d="M8.5 15C11 15 14.5 13.2 15.5 8.5C12 9 9.2 11 8.5 15Z" stroke="#22C55E" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4C9.5 4 8.5 5 8.5 6.8V9H14V10H7C5.2 10 4 11.2 4 13.2C4 15.2 5.1 16.5 6.8 16.5H8.5V14.2C8.5 12.6 9.7 11.5 11.5 11.5H15C16.4 11.5 17.5 10.4 17.5 9V6.8C17.5 5 16.2 4 12 4Z" stroke="#3B82F6" strokeWidth="1.6" fill="#3B82F6" fillOpacity="0.15" />
          <path d="M12 20C14.5 20 15.5 19 15.5 17.2V15H10V14H17C18.8 14 20 12.8 20 10.8C20 8.8 18.9 7.5 17.2 7.5H15.5V9.8C15.5 11.4 14.3 12.5 12.5 12.5H9C7.6 12.5 6.5 13.6 6.5 15V17.2C6.5 19 7.8 20 12 20Z" stroke="#EAB308" strokeWidth="1.6" fill="#EAB308" fillOpacity="0.15" />
        </svg>
      );
    case "testing":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 4H15M10 4V9L5.5 17.2C4.8 18.4 5.7 20 7.1 20H16.9C18.3 20 19.2 18.4 18.5 17.2L14 9V4" stroke="#10B981" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 15H16.5" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 18H17.5C19.4 18 21 16.4 21 14.5C21 12.7 19.6 11.2 17.8 11C17.2 7.9 14.5 5.5 11.2 5.5C7.6 5.5 4.6 8.4 4.6 12C4.6 12.2 4.6 12.4 4.6 12.6C3.4 13.2 2.5 14.4 2.5 15.8C2.5 17 3.5 18 4.8 18H7Z" stroke="#06B6D4" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" stroke="#6366F1" strokeWidth="1.7" />
          <circle cx="18" cy="7" r="2.5" stroke="#06B6D4" strokeWidth="1.7" />
          <circle cx="18" cy="17" r="2.5" stroke="#8B5CF6" strokeWidth="1.7" />
          <path d="M8.3 11L15.7 7.8M8.3 13L15.7 16.2" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 9L4 12L8 15M16 9L20 12L16 15M13.5 6L10.5 18"
            className="stroke-indigo-500 dark:stroke-cyan-400"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function SocialIcon({ name, className = "w-5 h-5" }) {
  switch (name) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 6.5L12 13L20.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
