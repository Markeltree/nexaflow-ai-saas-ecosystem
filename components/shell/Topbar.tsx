"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, HelpCircle, Menu, Search, Sparkles } from "lucide-react";
import { Avatar, IconButton } from "@/components/ui";
import { CURRENT_USER } from "@/lib/nav";
import { NOTIFICATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Topbar({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-bg/85 px-4 backdrop-blur-xl lg:px-6">
      <IconButton label="Open menu" onClick={onMenu} className="lg:hidden">
        <Menu className="size-4" />
      </IconButton>

      <button
        type="button"
        onClick={onSearch}
        className="flex h-9 w-full max-w-md items-center gap-2 rounded-lg border border-line bg-panel px-3 text-[13px] text-dim transition-colors hover:border-line-2"
      >
        <Search className="size-4" aria-hidden="true" />
        <span className="flex-1 text-left">Search contacts, conversations, workflows…</span>
        <kbd className="hidden rounded border border-line-2 px-1.5 font-sans text-[10.5px] sm:inline">Ctrl K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-1">
        <button
          type="button"
          onClick={onSearch}
          className="mr-1 hidden h-8 items-center gap-1.5 rounded-lg border border-brand/30 bg-brand/10 px-2.5 text-xs font-medium text-brand-2 transition-colors hover:bg-brand/15 md:inline-flex"
        >
          <Sparkles className="size-3.5" aria-hidden="true" />
          Ask NexaFlow AI
        </button>
        <IconButton label="Help">
          <HelpCircle className="size-4" />
        </IconButton>

        <div className="relative" ref={panelRef}>
          <IconButton label="Notifications" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            <Bell className="size-4" />
            {!read ? <span className="absolute right-2 top-2 size-1.5 rounded-full bg-brand" /> : null}
          </IconButton>
          {open ? (
            <div className="absolute right-0 top-10 z-50 w-80 overflow-hidden rounded-xl border border-line-2 bg-panel shadow-2xl">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-[13px] font-semibold">Notifications</p>
                <button type="button" onClick={() => setRead(true)} className="text-xs text-brand-2 hover:underline">
                  Mark all as read
                </button>
              </div>
              <ul className="max-h-96 overflow-y-auto">
                {NOTIFICATIONS.map((n) => (
                  <li key={n.id} className="flex gap-3 border-b border-line px-4 py-3 last:border-0 hover:bg-panel-2">
                    <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", read ? "bg-transparent" : "bg-brand")} />
                    <div className="min-w-0">
                      <p className="text-[12.5px] text-fg">{n.title}</p>
                      <p className="mt-0.5 text-[11.5px] text-muted">{n.detail}</p>
                      <p className="mt-1 text-[10.5px] text-dim">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <span className="mx-2 hidden h-5 w-px bg-line sm:block" />
        <button type="button" className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-panel-2" aria-label="Account">
          <Avatar name={CURRENT_USER.name} size={28} />
          <span className="hidden text-left leading-tight sm:block">
            <span className="block text-[12.5px] font-medium">{CURRENT_USER.name}</span>
            <span className="block text-[10.5px] text-dim">{CURRENT_USER.email}</span>
          </span>
        </button>
      </div>
    </header>
  );
}
