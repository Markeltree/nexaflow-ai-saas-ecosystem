import { cn } from "./utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

/** Shared button styling, usable on <button> and on <Link> without nesting. */
export function buttonClass(variant: ButtonVariant = "secondary", size: "sm" | "md" = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    size === "sm" ? "h-7 px-2.5 text-xs" : "h-9 px-3.5 text-[13px]",
    variant === "primary" && "bg-brand text-[#04210f] hover:bg-brand-2",
    variant === "secondary" && "border border-line-2 bg-panel-2 text-fg hover:bg-raised",
    variant === "ghost" && "text-muted hover:bg-panel-2 hover:text-fg",
    variant === "danger" && "border border-danger/30 bg-danger/10 text-danger hover:bg-danger/15",
    className,
  );
}
