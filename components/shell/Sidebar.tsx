"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { Avatar, Progress } from "@/components/ui";
import { CURRENT_USER, NAV_GROUPS } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn("fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-line bg-panel transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/overview" aria-label="NexaFlow overview">
            <Logo />
          </Link>
          <button type="button" onClick={onClose} aria-label="Close menu" className="rounded-md p-1 text-muted hover:text-fg lg:hidden">
            <X className="size-4" />
          </button>
        </div>

        <button
          type="button"
          className="mx-3 mb-2 flex items-center gap-2.5 rounded-lg border border-line bg-panel-2 px-2.5 py-2 text-left transition-colors hover:bg-raised"
        >
          <span className="grid size-6 place-items-center rounded-md bg-brand/15 text-[11px] font-bold text-brand">AS</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12.5px] font-medium text-fg">{CURRENT_USER.workspace}</span>
            <span className="block text-[10.5px] text-dim">Workspace</span>
          </span>
          <ChevronDown className="size-3.5 text-dim" />
        </button>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 pb-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mt-4 first:mt-2">
              <p className="mb-1 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-dim">{group.label}</p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-2.5 py-[7px] text-[13px] font-medium transition-colors",
                          active ? "bg-brand/12 text-brand-2" : "text-muted hover:bg-panel-2 hover:text-fg",
                        )}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                        <span className="flex-1">{item.label}</span>
                        {item.badge ? (
                          <span className={cn("rounded-md px-1.5 text-[10.5px] font-semibold", active ? "bg-brand/20 text-brand-2" : "bg-line-2 text-muted")}>
                            {item.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="space-y-3 border-t border-line p-3">
          <div className="rounded-lg border border-line bg-panel-2 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-fg">Enterprise Plan</span>
              <span className="text-dim">51%</span>
            </div>
            <Progress value={51} className="mt-2" />
            <p className="mt-1.5 text-[11px] text-muted">12,640 / 25,000 AI credits</p>
          </div>
          <div className="flex items-center gap-2.5 px-1">
            <Avatar name={CURRENT_USER.name} size={30} online />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-fg">{CURRENT_USER.name}</p>
              <p className="truncate text-[11px] text-dim">{CURRENT_USER.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
