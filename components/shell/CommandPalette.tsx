"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, User } from "lucide-react";
import { ALL_NAV } from "@/lib/nav";
import { CONTACTS } from "@/lib/data";
import { cn } from "@/lib/utils";

interface Result {
  id: string;
  label: string;
  hint: string;
  href: string;
  kind: "page" | "contact";
}

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    const pages: Result[] = ALL_NAV.map((item) => ({
      id: item.href,
      label: item.label,
      hint: item.description,
      href: item.href,
      kind: "page",
    }));
    const contacts: Result[] = CONTACTS.map((c) => ({
      id: c.id,
      label: c.name,
      hint: `${c.title} · ${c.company}`,
      href: `/contacts?id=${c.id}`,
      kind: "contact",
    }));
    if (!q) return pages;
    return [...pages, ...contacts].filter((r) => `${r.label} ${r.hint}`.toLowerCase().includes(q)).slice(0, 9);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  if (!open) return null;

  const go = (result: Result | undefined) => {
    if (!result) return;
    router.push(result.href);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-line-2 bg-panel shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setIndex((i) => Math.min(results.length - 1, i + 1));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setIndex((i) => Math.max(0, i - 1));
              } else if (event.key === "Enter") {
                go(results[index]);
              } else if (event.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Jump to a page or search contacts…"
            aria-label="Search pages and contacts"
            className="h-12 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-dim"
          />
          <kbd className="rounded border border-line-2 px-1.5 text-[10.5px] text-dim">Esc</kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? <li className="px-3 py-6 text-center text-sm text-muted">No results for “{query}”</li> : null}
          {results.map((result, i) => {
            const Icon = result.kind === "page" ? ALL_NAV.find((n) => n.href === result.href)?.icon ?? User : User;
            return (
              <li key={result.id}>
                <button
                  type="button"
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => go(result)}
                  className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left", i === index ? "bg-raised" : "")}
                >
                  <Icon className="size-4 text-muted" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] text-fg">{result.label}</span>
                    <span className="block truncate text-[11.5px] text-dim">{result.hint}</span>
                  </span>
                  {i === index ? <CornerDownLeft className="size-3.5 text-dim" aria-hidden="true" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
