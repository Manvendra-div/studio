import type { LucideProps } from "lucide-react";

export const Icons = {
  logo: (props: LucideProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 7v3.5a1.5 1.5 0 0 0 3 0V7" />
      <path d="M10 12v5" />
      <path d="M14 7v8" />
      <path d="M17 7v8" />
    </svg>
  ),
};
