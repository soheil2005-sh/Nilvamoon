type SectionIconProps = {
  name: string;
  size?: number;
  className?: string;
};

const PATHS: Record<string, React.ReactNode> = {
  pot: (
    <>
      <path d="M4 10h16v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" />
      <path d="M2 12h2M20 12h2M9 6c0-1.2 1-1.6 1.5-2.5M14 6c0-1.2 1-1.6 1.5-2.5" />
    </>
  ),
  heritage: (
    <>
      <path d="M4 20h16M6 20V9l6-5 6 5v11" />
      <path d="M10 20v-5h4v5M9 10h.01M15 10h.01" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5S14.4 18.1 12 20.5C9.6 18.1 8.4 15.2 8.4 12S9.6 5.9 12 3.5Z" />
    </>
  ),
  sunrise: (
    <>
      <path d="M3 18h18M6.5 14a5.5 5.5 0 0 1 11 0" />
      <path d="M12 4v3M4.9 7.9l2.1 2.1M19.1 7.9 17 10M2 21h20" />
    </>
  ),
  dessert: (
    <>
      <path d="M5 20h14M6 20l1.4-7h9.2L18 20" />
      <path d="M7.4 13a4.6 4.6 0 0 1 9.2 0M12 4.5v2M12 3.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" />
    </>
  ),
  cup: (
    <>
      <path d="M5 8h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5Z" />
      <path d="M16 9.5h1.6a2.4 2.4 0 0 1 0 4.8H16M4 22h13M8 5c0-1 1-1.4 1.4-2.2M12 5c0-1 1-1.4 1.4-2.2" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 4-13 14-14 1 10-4 15-11 15-2 0-3-1-3-1Z" />
      <path d="M5 19c2-4 5-6.5 9-8" />
    </>
  ),
  balance: (
    <>
      <path d="M12 4v16M7 20h10M4 9h16" />
      <path d="M4 9l-2 5a3 3 0 0 0 6 0L6 9M18 9l-2 5a3 3 0 0 0 6 0l-2-5" />
    </>
  ),
  mind: (
    <>
      <path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.6A3.4 3.4 0 0 0 4 11.7c0 1.3.7 2.4 1.8 3a3.3 3.3 0 0 0 3.2 4.1H10V4.5Z" />
      <path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v.6a3.4 3.4 0 0 1 2 3.1c0 1.3-.7 2.4-1.8 3a3.3 3.3 0 0 1-3.2 4.1H14V4.5Z" />
    </>
  ),
  heart: (
    <path d="M20.6 8.6c0 5-8.6 10.7-8.6 10.7S3.4 13.6 3.4 8.6a4.6 4.6 0 0 1 8.6-2.1 4.6 4.6 0 0 1 8.6 2.1Z" />
  ),
  wave: <path d="M3 13c2.5 0 3.5-4 6-4s3.5 6 6 6 3.5-5 6-5M3 18c2.5 0 3.5-3 6-3s3.5 4 6 4 3.5-3 6-3" />,
  cloud: (
    <path d="M7 18a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.3 10 3.8 3.8 0 0 1 17 18Z" />
  ),
  hands: (
    <>
      <path d="M8 20c-2-2-4-4.2-4-6.5A2.5 2.5 0 0 1 8.5 12L12 15" />
      <path d="M16 20c2-2 4-4.2 4-6.5A2.5 2.5 0 0 0 15.5 12L12 15" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5.5-5.5 2 2-5.5Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6v6c0 4 3 7 7 8.5 4-1.5 7-4.5 7-8.5V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  masks: (
    <>
      <path d="M4 8h7v5a3.5 3.5 0 0 1-7 0Z" />
      <path d="M13 11h7v5a3.5 3.5 0 0 1-7 0Z" />
      <path d="M6 10.5h1M8.5 10.5h1M15 13.5h1M17.5 13.5h1" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-7M12 14c0-3-2-5-5-5H4c0 3 2 5 5 5Z" />
      <path d="M12 12c0-3 2-5 5-5h3c0 3-2 5-5 5Z" />
    </>
  ),
  clipboard: (
    <>
      <path d="M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
      <rect x="8" y="2.5" width="8" height="4" rx="1.2" />
      <path d="M8.5 12h7M8.5 16h5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
    </>
  ),
  moon: (
    <>
      <path d="M20.3 14.6A8.4 8.4 0 0 1 9.4 3.7 8.5 8.5 0 1 0 20.3 14.6Z" />
      <path d="m16.5 4 .6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6Z" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 4 1.8 4.4L18.2 10l-4.4 1.8L12 16.2l-1.8-4.4L5.8 10l4.4-1.6Z" />
      <path d="m18 16 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21Z" />
      <path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h6" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="M15.5 15.5 20 20" />
    </>
  ),
  arrow: <path d="M19 12H5M11 6l-6 6 6 6" />,
};

export default function SectionIcon({
  name,
  size = 22,
  className,
}: SectionIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.55}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name] ?? PATHS.sparkles}
    </svg>
  );
}
