import { PORTFOLIO_INFO, SocialLink } from "@/data/portfolio";

interface SocialLinksProps {
  variant?: "dark" | "light";
  showLabels?: boolean;
  className?: string;
}

export function SocialIcon({
  name,
  className = "h-4 w-4",
}: {
  name: SocialLink["name"];
  className?: string;
}) {
  switch (name) {
    case "GitHub":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
  }
}

export default function SocialLinks({
  variant = "dark",
  showLabels = false,
  className = "",
}: SocialLinksProps) {
  const baseStyles =
    variant === "dark"
      ? "border-white/15 bg-white/5 text-slate-200 hover:border-sky-400/60 hover:bg-white/15 hover:text-white"
      : "border-slate-200 bg-white text-slate-700 hover:border-[#1974d2] hover:bg-blue-50/70 hover:text-[#002868]";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {PORTFOLIO_INFO.socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className={`inline-flex items-center gap-2 rounded-xl border transition-all duration-200 ${
            showLabels ? "px-4 py-2 text-xs sm:text-sm font-medium" : "h-10 w-10 justify-center"
          } ${baseStyles}`}
        >
          <SocialIcon name={social.name} className="h-4 w-4 shrink-0" />
          {showLabels && <span>{social.name}</span>}
        </a>
      ))}
    </div>
  );
}
