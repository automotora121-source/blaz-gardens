import type { IconName } from "@/config/types";

const paths: Record<IconName, React.ReactNode> = {
  leaf: <path d="M5 19c0-9 6-14 15-15 0 10-5 15-13 15H5zm0 0 8-8" />,
  sprout: <path d="M12 21v-8m0 0c0-4-3-6-7-6 0 4 3 6 7 6zm0-2c0-4 3-7 7-7 0 4-3 7-7 7zM7 21h10" />,
  tree: <path d="M12 3 6 11h3l-4 6h14l-4-6h3zM12 17v4" />,
  scissors: <><circle cx="6" cy="7" r="2.5" /><circle cx="6" cy="17" r="2.5" /><path d="M8 8.5 20 17M8 15.5 20 7" /></>,
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  bug: <><rect x="8" y="8" width="8" height="11" rx="4" /><path d="M9.5 8a2.500 2.500 0 0 1 5 0M4 9l4 2M20 9l-4 2M3 14h5M21 14h-5M4 20l4-3M20 20l-4-3" /></>,
  spray: <path d="M8 10h6v11H8zM9 10V7h4v3M13 5h2M18 3h1M18 6h2M18 9h1" />,
  shield: <path d="M12 3 5 6v6c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6z" />,
  truck: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  grid: <path d="M4 5h16v14H4zM4 12h16M10 5v7M15 12v7" />,
  layers: <path d="m12 4 9 5-9 5-9-5zM3 14l9 5 9-5" />,
  check: <path d="m5 12 4 4L19 6" />,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15 9-2 4-4 2 2-4z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  wrench: <path d="m14.7 6.3 3-3a5 5 0 0 0-6.4 6.4l-7 7a2 2 0 1 0 2.8 2.8l7-7a5 5 0 0 0 6.4-6.4l-3 3z" />,
  home: <path d="m3 11 9-8 9 8M5 10v10h14V10M9 20v-6h6v6" />,
  whatsapp: <><path d="M3.500 20.500 5 16A8.500 8.500 0 1 1 8 19z" /><path d="M9.200 8.800c.4 2.200 2.600 4.500 5 5.300l1.300-1.300-2.100-1-.8.8c-.9-.3-1.800-1.200-2.100-2.100l.8-.8-1-2.100z" /></>,
  instagram: <><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" /></>,
  facebook: <path d="M14 8.500h2.500V5H14c-2.200 0-3.500 1.500-3.500 3.600V11H8v3.500h2.500V20H14v-5.500h2.500L17 11h-3V9c0-.3.200-.5.500-.5z" />,
  tiktok: <path d="M14 4v11a4 4 0 1 1-4-4M14 4c.5 3 2.500 4.500 5 5" />,
};

export function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.040 2a9.900 9.900 0 0 0-8.450 15.050L2 22l5.100-1.560A9.900 9.900 0 1 0 12.040 2zm0 1.800a8.100 8.100 0 1 1-4.230 15.010l-.3-.18-3.030.93.97-2.950-.2-.31A8.100 8.100 0 0 1 12.040 3.800zM8.700 7.600c-.17 0-.45.060-.68.320-.24.260-.9.880-.9 2.150s.92 2.500 1.050 2.670c.13.170 1.800 2.900 4.450 3.950 2.200.87 2.650.7 3.130.65.480-.04 1.540-.63 1.760-1.240.22-.6.220-1.130.15-1.240-.06-.11-.24-.17-.5-.3-.26-.14-1.540-.76-1.780-.85-.24-.09-.4-.13-.58.130-.17.260-.67.850-.82 1.020-.15.170-.3.200-.57.070-.26-.13-1.100-.4-2.100-1.300-.78-.69-1.300-1.540-1.450-1.800-.15-.26-.02-.4.110-.53.120-.12.260-.3.390-.45.130-.15.170-.26.260-.43.090-.17.040-.33-.02-.46-.07-.13-.58-1.420-.8-1.940-.2-.5-.42-.43-.58-.44z" />
    </svg>
  );
}

export function InstagramIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
