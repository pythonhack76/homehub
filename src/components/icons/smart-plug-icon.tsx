import type { SVGProps } from "react";

export function SmartPlugIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22v-5" />
      <path d="M9 17h6" />
      <path d="M14 17a2 2 0 1 0-4 0" />
      <path d="M12 12V2" />
      <path d="M4.5 8.5a2 2 0 1 1 4 0v3a2 2 0 0 1-4 0v-3z" />
      <path d="M15.5 8.5a2 2 0 1 1 4 0v3a2 2 0 0 1-4 0v-3z" />
    </svg>
  );
}
