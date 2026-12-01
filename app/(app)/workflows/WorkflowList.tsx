"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Sparkles, Workflow, Zap } from "lucide-react";
import { Badge, Button, Card, PageHeader, SearchInput, Toggle } from "@/components/ui";
import { WORKFLOWS } from "@/lib/data";
import { formatNumber } from "@/lib/utils";
import { buttonClass } from "@/lib/button";

const TEMPLATES = [
  { name: "Speed-to-lead call", detail: "Voice agent calls new leads within 60 seconds" },
  { name: "Meeting no-show recovery", detail: "Reschedule missed demos by SMS and email" },
  { name: "Churn risk alert", detail: "Flag accounts with falling usage to CSMs" },
];

export default function WorkflowList() {
  const [items, setItems] = useState(WORKFLOWS);
  const [query, setQuery] = useState("");
  const visible = items.filter((w) => `${w.name} ${w.description} ${w.trigger}`.toLowerCase().includes(query.toLowerCase()));
  const activeCount = items.filter((w) => w.active).length;
  const totalRuns = items.reduce((s, w) => s + w.runs, 0);

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Workflows"
        description="Automate lead handling, support and operations with AI steps."
        actions={
          <Link href="/workflows/lead-qualification" className={buttonClass("primary")}>
            <Plus className="size-4" /> Create workflow
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Active workflows", `${activeCount} / ${items.length}`],
          ["Runs this month", formatNumber(totalRuns)],
          ["Hours saved (est.)", "1,248 h"],
        ].map(([label, value]) => (
          <Card key={label} className="p-4">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line p-4">
            <SearchInput value={query} onChange={setQuery} placeholder="Search workflows…" className="w-full max-w-xs" />
          </div>
          <ul className="divide-y divide-line">
            {visible.map((w) => (
              <li key={w.id} className="flex flex-wrap items-center gap-4 px-4 py-4 hover:bg-panel-2 sm:flex-nowrap">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line-2 bg-panel-2 text-brand">
                  <Workflow className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <Link href={`/workflows/${w.id}`} className="flex items-center gap-2 text-[13.5px] font-medium hover:text-brand-2">
                    {w.name}
                    <Badge tone={w.active ? "green" : "gray"}>{w.active ? "Active" : "Paused"}</Badge>
                  </Link>
                  <p className="mt-0.5 truncate text-[12px] text-muted">{w.description}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-dim">
                    <Zap className="size-3" /> {w.trigger} · {w.steps} steps · last run {w.lastRun}
                  </p>
                </div>
                <div className="hidden text-right md:block">
                  <p className="text-[13px] font-medium">{formatNumber(w.runs)}</p>
                  <p className="text-[11px] text-dim">runs</p>
                </div>
                <div className="hidden w-20 text-right md:block">
                  <p className="text-[13px] font-medium text-brand-2">{w.success}%</p>
                  <p className="text-[11px] text-dim">success</p>
                </div>
                <Toggle
                  label={`${w.active ? "Pause" : "Activate"} ${w.name}`}
                  checked={w.active}
                  onChange={(next) => setItems((prev) => prev.map((x) => (x.id === w.id ? { ...x, active: next } : x)))}
                />
                <Link href={`/workflows/${w.id}`} aria-label={`Open ${w.name}`} className="rounded-md p-1.5 text-dim hover:bg-raised hover:text-fg">
                  <ArrowRight className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="h-fit p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold">
            <Sparkles className="size-4 text-brand" /> Generate with AI
          </p>
          <p className="mt-1 text-[12px] text-muted">Describe what should happen and NexaFlow drafts the workflow.</p>
          <textarea
            rows={3}
            placeholder="e.g. When a lead books a demo, send a reminder SMS 1 hour before…"
            aria-label="Describe a workflow"
            className="mt-3 w-full resize-none rounded-lg border border-line bg-panel-2 p-2.5 text-[12.5px] outline-none placeholder:text-dim focus:border-brand/50"
          />
          <Button variant="primary" className="mt-2 w-full">
            Generate workflow
          </Button>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-dim">Templates</p>
          <ul className="mt-2 space-y-2">
            {TEMPLATES.map((t) => (
              <li key={t.name}>
                <button type="button" className="w-full rounded-lg border border-line bg-panel-2 p-3 text-left transition-colors hover:border-line-2">
                  <p className="text-[12.5px] font-medium">{t.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-muted">{t.detail}</p>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
