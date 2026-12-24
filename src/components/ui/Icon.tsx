import type { IconName } from "@/types/content";

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "line-icon" }: IconProps) {
  switch (name) {
    case "chat":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.4-.7L4 21l1.5-4.2a8.5 8.5 0 1 1 15-5.3Z" />
          <path d="M8 10h8M8 14h5" />
        </svg>
      );

    case "heart-pulse":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
          <path d="M3.8 12H8l2-3.1 2.3 6 2-2.9h5.8" />
        </svg>
      );

    case "target":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );

    case "badge-check":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 2 3 2.2 3.7.5.6 3.6 2.2 3-2.2 3-.6 3.6-3.7.5L12 21l-3-2.6-3.7-.5-.6-3.6-2.2-3 2.2-3 .6-3.6L9 4.2 12 2Z" />
          <path d="m8.5 11.5 2.3 2.3 4.9-5" />
        </svg>
      );

    case "graduation-cap":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m2 9 10-5 10 5-10 5-10-5Z" />
          <path d="M6 11v5c3 3.2 9 3.2 12 0v-5M22 9v7" />
        </svg>
      );

    case "briefcase":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V4h8v3M3 12a20 20 0 0 0 18 0M12 12v3" />
        </svg>
      );

    case "globe":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );

    case "stethoscope":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 3v2M11 3v2M4 5v4a4 4 0 0 0 8 0V5M8 13v2a5 5 0 0 0 10 0v-2" />
          <circle cx="18" cy="10.5" r="2.5" />
        </svg>
      );

    case "leaf":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.5 3.5c-1.5 6.5-.4 9-4 12.5-3 3-7.5 2.6-10.3-.2C2.4 12 5 6.1 10.2 5.4c4.2-.6 7.7-.9 10.3-1.9ZM4 20c4-5 8.5-7.5 12-9.5" />
        </svg>
      );

    case "book-open":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 7v13M3 5c3.5-1 6.5-.2 9 2 2.5-2.2 5.5-3 9-2v13c-3.5-1-6.5-.2-9 2-2.5-2.2-5.5-3-9-2V5Z" />
          <path d="M6 9c1.4-.1 2.5.3 3.5.9M15 9.9c1-.6 2.1-1 3.5-.9" />
        </svg>
      );

    case "calendar":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18M8 15h2M14 15h2M8 18h2" />
        </svg>
      );

    case "check":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "play":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none" />
        </svg>
      );

    case "pause":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 5h3v14H8zM15 5h3v14h-3z" fill="currentColor" stroke="none" />
        </svg>
      );

    case "menu":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );

    case "close":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
  }
}
