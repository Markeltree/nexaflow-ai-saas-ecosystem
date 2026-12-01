"use client";

import { useState } from "react";
import { Check, Plus, Webhook } from "lucide-react";
import { Badge, Button, Card, PageHeader, SearchInput } from "@/components/ui";
import { INTEGRATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "AI", "Automation", "Communication", "CRM", "Productivity", "Payments", "E-commerce"] as const;

export default function IntegrationsView() {
  const [items, setItems] = useState(INTEGRATIONS);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const visible = items.filter(
    (i) => (category === "All" || i.category === category) && `${i.name} ${i.description}`.toLowerCase().includes(query.toLowerCase()),
  );
  const connected = items.filter((i) => i.connected).length;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Integrations"
        description={`${connected} of ${items.length} apps connected. Integrations power workflow steps, voice agents and the knowledge base.`}
        actions={
          <>
            <Button>
              <Webhook className="size-4" /> Webhooks
            </Button>
            <Button variant="primary">
              <Plus className="size-4" /> Request integration
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Search integrations…" className="w-full sm:w-72" />
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                category === c ? "border-brand/40 bg-brand/10 text-brand-2" : "border-line-2 text-muted hover:text-fg",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {visible.map((app) => (
          <Card key={app.id} className="flex flex-col p-4">
            <div className="flex items-start justify-between">
              <span
                className="grid size-11 place-items-center rounded-xl text-[13px] font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${app.color}, ${app.color}aa)` }}
                aria-hidden="true"
              >
                {app.mono}
              </span>
              {app.connected ? (
                <Badge tone="green">
                  <Check className="size-3" /> Connected
                </Badge>
              ) : (
                <Badge>{app.category}</Badge>
              )}
            </div>
            <p className="mt-4 text-[14px] font-semibold">{app.name}</p>
            <p className="mt-1 flex-1 text-[12.5px] leading-relaxed text-muted">{app.description}</p>
            <div className="mt-4 flex gap-2">
              {app.connected ? (
                <>
                  <Button size="sm" className="flex-1">Configure</Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setItems((prev) => prev.map((x) => (x.id === app.id ? { ...x, connected: false } : x)))}
                  >
                    Disconnect
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  onClick={() => setItems((prev) => prev.map((x) => (x.id === app.id ? { ...x, connected: true } : x)))}
                >
                  Connect
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
      {visible.length === 0 ? <p className="py-16 text-center text-[13px] text-muted">No integrations match your search.</p> : null}
    </div>
  );
}
