"use client";

import { useState } from "react";
import { GripVertical, Plus, SlidersHorizontal } from "lucide-react";
import { Avatar, Badge, Button, Card, PageHeader, Progress } from "@/components/ui";
import { DEAL_STAGES, DEALS, type Deal, type DealStage } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

const STAGE_COLOR: Record<DealStage, string> = {
  "New Lead": "#8b9792",
  Qualified: "#5b8def",
  Proposal: "#a78bfa",
  Negotiation: "#f5a524",
  Won: "#22c55e",
};

const PROBABILITY: Record<DealStage, number> = { "New Lead": 15, Qualified: 40, Proposal: 60, Negotiation: 75, Won: 100 };

export default function Pipeline() {
  const [deals, setDeals] = useState<Deal[]>(DEALS);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<DealStage | null>(null);

  const open = deals.filter((d) => d.stage !== "Won");
  const pipelineValue = open.reduce((s, d) => s + d.value, 0);
  const weighted = open.reduce((s, d) => s + (d.value * d.probability) / 100, 0);
  const won = deals.filter((d) => d.stage === "Won").reduce((s, d) => s + d.value, 0);

  const moveTo = (stage: DealStage) => {
    if (!dragId) return;
    setDeals((prev) => prev.map((d) => (d.id === dragId ? { ...d, stage, probability: PROBABILITY[stage] } : d)));
    setDragId(null);
    setOverStage(null);
  };

  return (
    <div className="space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Deals"
        description="Drag deals between stages to update the pipeline."
        actions={
          <>
            <Button>
              <SlidersHorizontal className="size-4" /> Filters
            </Button>
            <Button variant="primary">
              <Plus className="size-4" /> New deal
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Open pipeline", formatCurrency(pipelineValue), `${open.length} open deals`],
          ["Weighted forecast", formatCurrency(Math.round(weighted)), "By stage probability"],
          ["Won this month", formatCurrency(won), "+22% vs. last month"],
          ["Avg. sales cycle", "18 days", "−4 days vs. last month"],
        ].map(([label, value, note]) => (
          <Card key={label} className="p-4">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
            <p className="mt-0.5 text-[11px] text-dim">{note}</p>
          </Card>
        ))}
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {DEAL_STAGES.map((stage) => {
          const items = deals.filter((d) => d.stage === stage);
          const total = items.reduce((s, d) => s + d.value, 0);
          return (
            <section
              key={stage}
              aria-label={stage}
              onDragOver={(e) => {
                e.preventDefault();
                setOverStage(stage);
              }}
              onDragLeave={() => setOverStage((s) => (s === stage ? null : s))}
              onDrop={() => moveTo(stage)}
              className={cn(
                "flex w-64 shrink-0 flex-col rounded-xl border bg-panel transition-colors xl:w-auto xl:min-w-0 xl:flex-1",
                overStage === stage ? "border-brand/50 bg-brand/[0.04]" : "border-line",
              )}
            >
              <header className="border-b border-line p-3.5">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-[13px] font-semibold">
                    <span className="size-2 rounded-full" style={{ background: STAGE_COLOR[stage] }} />
                    {stage}
                    <span className="rounded bg-line-2 px-1.5 text-[10.5px] font-medium text-muted">{items.length}</span>
                  </p>
                  <button type="button" aria-label={`Add deal to ${stage}`} className="rounded p-1 text-dim hover:bg-panel-2 hover:text-fg">
                    <Plus className="size-3.5" />
                  </button>
                </div>
                <p className="mt-1 text-xs text-muted">{formatCurrency(total)}</p>
              </header>
              <ul className="flex min-h-40 flex-1 flex-col gap-2.5 p-2.5">
                {items.map((deal) => (
                  <li
                    key={deal.id}
                    draggable
                    onDragStart={() => setDragId(deal.id)}
                    onDragEnd={() => {
                      setDragId(null);
                      setOverStage(null);
                    }}
                    className={cn(
                      "group cursor-grab rounded-lg border border-line bg-panel-2 p-3 transition-all hover:border-line-2 active:cursor-grabbing",
                      dragId === deal.id && "opacity-40",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium">{deal.name}</p>
                        <p className="truncate text-[11.5px] text-muted">{deal.company}</p>
                      </div>
                      <GripVertical className="size-4 shrink-0 text-dim opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-[14px] font-semibold">{formatCurrency(deal.value)}</p>
                      <Badge tone={deal.source === "Voice agent" ? "amber" : "gray"}>{deal.source}</Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Progress value={deal.probability} className="flex-1" />
                      <span className="text-[10.5px] text-muted">{deal.probability}%</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                      <span className="flex items-center gap-1.5 text-[11px] text-muted">
                        <Avatar name={deal.owner} size={20} />
                        {deal.owner}
                      </span>
                      <span className="text-[10.5px] text-dim">{deal.age} in stage</span>
                    </div>
                  </li>
                ))}
                {items.length === 0 ? (
                  <li className="grid flex-1 place-items-center rounded-lg border border-dashed border-line-2 text-[12px] text-dim">
                    Drop a deal here
                  </li>
                ) : null}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
