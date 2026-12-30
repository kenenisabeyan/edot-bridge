import React from "react";

interface IconProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

const svgBase = (size = 16, strokeWidth = 1.75) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
});

export function IconArrowRight({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function IconArrowLeft({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export function IconSearch({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function IconGlobe({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

export function IconShieldCheck({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconCode({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export function IconTerminal({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

export function IconPlay({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

export function IconBookOpen({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

export function IconBriefcase({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export function IconAward({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

export function IconClock({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function IconMapPin({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function IconCheck({ className = "", size = 16, strokeWidth = 2 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function IconSparkles({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

export function IconCpu({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2" />
      <path d="M15 20v2" />
      <path d="M2 15h2" />
      <path d="M2 9h2" />
      <path d="M20 15h2" />
      <path d="M20 9h2" />
      <path d="M9 2v2" />
      <path d="M9 20v2" />
    </svg>
  );
}

export function IconMessageSquare({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function IconFileText({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

export function IconTrendingUp({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

export function IconLayers({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export function IconMenu({ className = "", size = 18, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

export function IconX({ className = "", size = 18, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function IconZap({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

export function IconFlame({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

export function IconBuilding({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </svg>
  );
}

export function IconPrinter({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect width="12" height="8" x="6" y="14" />
    </svg>
  );
}

export function IconShare({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

export function IconPlus({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

export function IconSend({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export function IconBrandMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 17L10 7L14.5 13.5L20 5"
        stroke="#151B30"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="5" r="2.2" fill="#151B30" />
      <circle cx="4" cy="17" r="2.2" fill="#151B30" />
    </svg>
  );
}

export function IconCopy({ className = "", size = 16, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function IconChevronRight({ className = "", size = 14, strokeWidth = 1.75 }: IconProps) {
  return (
    <svg {...svgBase(size, strokeWidth)} className={className}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function CertificateSeal({ className = "", size = 56 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke="#3B4D7A" strokeWidth="1.25" strokeDasharray="3 3" />
      <circle cx="32" cy="32" r="21" stroke="#0EA5E9" strokeWidth="1.5" fill="#12182B" />
      <path
        d="M24 32.5L29.5 38L41 26"
        stroke="#F59E0B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
