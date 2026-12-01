import { cn } from "@/lib/utils";

/** NexaFlow mark: a rounded frame with open sides, echoing connected flows. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-6", className)} fill="none" aria-hidden="true">
      <path
        d="M9 3H6a3 3 0 0 0-3 3v3M15 3h3a3 3 0 0 1 3 3v3M21 15v3a3 3 0 0 1-3 3h-3M3 15v3a3 3 0 0 0 3 3h3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M8.5 15.5v-7l7 7v-7" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-fg">
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight">NexaFlow</span>
    </span>
  );
}
