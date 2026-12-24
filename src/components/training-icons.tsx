import type { SVGProps } from "react";

function LineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export function DumbbellIcon() {
  return (
    <LineIcon>
      <rect x="5" y="6" width="3" height="12" rx="1" />
      <rect x="16" y="6" width="3" height="12" rx="1" />
      <path d="M8 12h8M5 8.5H3.5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1H5M19 8.5h1.5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H19" />
    </LineIcon>
  );
}

export function ChatIcon() {
  return (
    <LineIcon>
      <path d="M5 3.5h9a2 2 0 0 1 2 2V11a2 2 0 0 1-2 2H8.5L5 16v-3a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z" />
      <path d="M19 8.5a2 2 0 0 1 2 2V16a2 2 0 0 1-2 2v3l-3.5-3H11a2 2 0 0 1-2-2" />
    </LineIcon>
  );
}

export function HomeGymIcon() {
  return (
    <LineIcon>
      <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5" />
      <path d="M9.5 14.5h5M9.5 12.5v4M14.5 12.5v4" />
    </LineIcon>
  );
}

export function ProgressIcon() {
  return (
    <LineIcon>
      <path d="M4 4v16h16" />
      <path d="m7.5 15.5 4-4.5 3 2.5L20 7M16 7h4v4" />
    </LineIcon>
  );
}
