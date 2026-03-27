import type { ServiceDef } from "@/lib/services";

const stroke = "currentColor";

export function ServiceIcon({ icon, className }: { icon: ServiceDef["icon"]; className?: string }) {
  const c = className ?? "h-7 w-7 text-accent-blue";
  switch (icon) {
    case "oil":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3v3M9 6h6M8 10h8l-1 11H9L8 10Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M10 14h4" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "brake":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="7" stroke={stroke} strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3" stroke={stroke} strokeWidth="1.5" />
          <path d="M12 5v2M12 17v2M5 12h2M17 12h2" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "engine":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M7 10h3l1-2h2l1 2h3v6H7v-6Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9 14h6" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "ac":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3v18M5.6 7.6l12.8 8.8M18.4 7.6L5.6 16.4"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "battery":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="5" y="7" width="14" height="10" rx="2" stroke={stroke} strokeWidth="1.5" />
          <path d="M19 10v4" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9 11h6" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "electric":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "steer":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="8" stroke={stroke} strokeWidth="1.5" />
          <path d="M12 12 16 8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.5" fill={stroke} />
        </svg>
      );
    default:
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="m14.7 6.3 1.4-1.4M4 13h3l3-8 4 18 3-9h4"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
