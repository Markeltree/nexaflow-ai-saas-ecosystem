"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  ChevronRight,
  Database,
  Flag,
  Hourglass,
  ListChecks,
  Mail,
  Maximize2,
  Megaphone,
  Play,
  Redo2,
  Sparkles,
  Split,
  Undo2,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react";
import { Badge, Button, Card, IconButton, Tabs, Toggle } from "@/components/ui";
import { BarChart } from "@/components/ui/charts";
import { EXECUTIONS, type WorkflowSummary } from "@/lib/data";
import { cn } from "@/lib/utils";

type Kind = "trigger" | "ai" | "action" | "condition" | "wait" | "end";

interface FlowNode {
  id: string;
  kind: Kind;
  title: string;
  detail: string;
  icon: LucideIcon;
  x: number;
  y: number;
}

const W = 216;
const H = 60;

const NODES: FlowNode[] = [
  { id: "trigger", kind: "trigger", title: "Trigger", detail: "New lead captured", icon: Zap, x: 302, y: 24 },
  { id: "score", kind: "ai", title: "AI Lead Scoring", detail: "Score lead based on behaviour and profile", icon: Sparkles, x: 302, y: 124 },
  { id: "crm", kind: "action", title: "Update CRM", detail: "Sync lead data and score to CRM", icon: Database, x: 302, y: 224 },
  { id: "check", kind: "condition", title: "Qualification Check", detail: "Score ≥ 70?", icon: Split, x: 302, y: 324 },
  { id: "email-hot", kind: "action", title: "Send Email", detail: "High-intent follow-up template", icon: Mail, x: 92, y: 454 },
  { id: "task", kind: "action", title: "Create Task", detail: "Ask AE to call within 1 hour", icon: ListChecks, x: 92, y: 554 },
  { id: "notify", kind: "action", title: "Notify Team", detail: "Post in #sales-priority on Slack", icon: Bell, x: 92, y: 654 },
  { id: "email-nurture", kind: "action", title: "Send Email", detail: "Nurture sequence · step 1", icon: Mail, x: 512, y: 454 },
  { id: "campaign", kind: "action", title: "Add to Campaign", detail: "Q2 nurture campaign", icon: Megaphone, x: 512, y: 554 },
  { id: "wait", kind: "wait", title: "Wait", detail: "2 days before next touch", icon: Hourglass, x: 512, y: 654 },
  { id: "end", kind: "end", title: "End", detail: "Workflow complete", icon: Flag, x: 302, y: 784 },
];

const EDGES: { from: string; to: string; label?: "Yes" | "No" }[] = [
  { from: "trigger", to: "score" },
  { from: "score", to: "crm" },
  { from: "crm", to: "check" },
  { from: "check", to: "email-hot", label: "Yes" },
  { from: "email-hot", to: "task" },
  { from: "task", to: "notify" },
  { from: "check", to: "email-nurture", label: "No" },
  { from: "email-nurture", to: "campaign" },
  { from: "campaign", to: "wait" },
  { from: "notify", to: "end" },
  { from: "wait", to: "end" },
];

/** The path a test run walks through (a qualified lead). */
const TEST_PATH = ["trigger", "score", "crm", "check", "email-hot", "task", "notify", "end"];

const KIND_STYLE: Record<Kind, string> = {
  trigger: "text-brand bg-brand/12 border-brand/30",
  ai: "text-violet bg-violet/12 border-violet/30",
  action: "text-[#8fb2ff] bg-info/12 border-info/30",
  condition: "text-warn bg-warn/12 border-warn/30",
  wait: "text-muted bg-line-2/60 border-line-2",
  end: "text-brand bg-brand/12 border-brand/30",
};

const CRITERIA = [
  { label: "Job title match", weight: 25 },
  { label: "Company size", weight: 20 },
  { label: "Industry relevance", weight: 20 },
  { label: "Website visits", weight: 15 },
  { label: "Email engagement", weight: 10 },
  { label: "Form completion", weight: 10 },
];

type Tab = "builder" | "executions" | "logs" | "analytics" | "versions";

export default function Builder({ workflow }: { workflow: WorkflowSummary }) {
  const [tab, setTab] = useState<Tab>("builder");
  const [selected, setSelected] = useState<string | null>("score");
  const [zoom, setZoom] = useState(0.9);
  const [active, setActive] = useState(workflow.active);
  const [runIndex, setRunIndex] = useState(-1);
  const [published, setPublished] = useState(false);

  const running = runIndex >= 0 && runIndex < TEST_PATH.length;
  const visited = new Set(runIndex >= 0 ? TEST_PATH.slice(0, runIndex + 1) : []);

  useEffect(() => {
    if (runIndex < 0) return;
    if (runIndex >= TEST_PATH.length) {
      const done = setTimeout(() => setRunIndex(-1), 2500);
      return () => clearTimeout(done);
    }
    const t = setTimeout(() => setRunIndex((i) => i + 1), 520);
    return () => clearTimeout(t);
  }, [runIndex]);

  const node = NODES.find((n) => n.id === selected) ?? null;

  return (
    <div className="flex h-[calc(100vh-56px)] min-h-[620px] flex-col">
      <div className="border-b border-line px-4 pt-4 lg:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted">
          <Link href="/workflows" className="hover:text-fg">
            Workflows
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-fg">{workflow.name}</span>
        </nav>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-[19px] font-semibold tracking-tight">
              {workflow.name}
              <Badge tone={active ? "green" : "gray"}>{active ? "Active" : "Paused"}</Badge>
            </h1>
            <p className="mt-0.5 text-[12.5px] text-muted">{workflow.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="mr-1 flex items-center gap-1.5 text-xs text-muted">
              <Check className="size-3.5 text-brand" /> Saved
            </span>
            <span className="flex items-center gap-2 text-xs text-muted">
              <Toggle checked={active} onChange={setActive} label="Workflow active" />
            </span>
            <Button
              size="sm"
              onClick={() => {
                setTab("builder");
                setRunIndex(0);
              }}
              disabled={running}
            >
              <Play className="size-3.5" /> {running ? "Running…" : "Test workflow"}
            </Button>
            <Button size="sm" variant="primary" onClick={() => setPublished(true)}>
              {published ? "Published v3.3" : "Publish"}
            </Button>
          </div>
        </div>
        <div className="mt-4">
          <Tabs
            value={tab}
            onChange={setTab}
            options={[
              { value: "builder", label: "Builder" },
              { value: "executions", label: "Executions" },
              { value: "logs", label: "Logs" },
              { value: "analytics", label: "Analytics" },
              { value: "versions", label: "Versions" },
            ]}
          />
        </div>
      </div>

      {tab === "builder" ? (
        <div className="flex min-h-0 flex-1">
          <div className="relative min-w-0 flex-1 overflow-auto bg-bg canvas-dots">
            <div className="sticky left-3 top-3 z-10 inline-flex items-center gap-0.5 rounded-lg border border-line bg-panel/95 p-0.5 shadow-lg backdrop-blur">
              <IconButton label="Undo" className="size-7"><Undo2 className="size-3.5" /></IconButton>
              <IconButton label="Redo" className="size-7"><Redo2 className="size-3.5" /></IconButton>
              <span className="mx-1 h-4 w-px bg-line-2" />
              <IconButton label="Zoom out" className="size-7" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(1)))}>
                <ZoomOut className="size-3.5" />
              </IconButton>
              <span className="w-10 text-center text-[11px] text-muted">{Math.round(zoom * 100)}%</span>
              <IconButton label="Zoom in" className="size-7" onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(1)))}>
                <ZoomIn className="size-3.5" />
              </IconButton>
              <IconButton label="Fit to screen" className="size-7" onClick={() => setZoom(0.9)}>
                <Maximize2 className="size-3.5" />
              </IconButton>
            </div>

            {runIndex >= TEST_PATH.length ? (
              <div className="absolute right-4 top-3 z-10 flex items-center gap-2 rounded-lg border border-brand/30 bg-panel px-3 py-2 text-xs shadow-lg">
                <Check className="size-4 text-brand" /> Test run passed · 8 steps · 1.9 s
              </div>
            ) : null}

            <div className="mx-auto" style={{ width: 820 * zoom, height: 880 * zoom }}>
              <div className="relative origin-top-left" style={{ width: 820, height: 880, transform: `scale(${zoom})` }}>
                <svg className="absolute inset-0" width={820} height={880} aria-hidden="true">
                  {EDGES.map((edge) => {
                    const a = NODES.find((n) => n.id === edge.from)!;
                    const b = NODES.find((n) => n.id === edge.to)!;
                    const x1 = a.x + W / 2;
                    const y1 = a.y + H;
                    const x2 = b.x + W / 2;
                    const y2 = b.y;
                    const midY = (y1 + y2) / 2;
                    const lit = visited.has(edge.from) && visited.has(edge.to);
                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <path
                          d={`M${x1},${y1} C${x1},${midY} ${x2},${midY} ${x2},${y2}`}
                          fill="none"
                          stroke={lit ? "#22c55e" : "#2c3833"}
                          strokeWidth={lit ? 2 : 1.5}
                          strokeDasharray={lit ? undefined : "0"}
                        />
                        <circle cx={x2} cy={y2} r="3" fill={lit ? "#22c55e" : "#2c3833"} />
                      </g>
                    );
                  })}
                </svg>

                {EDGES.filter((e) => e.label).map((edge) => {
                  const a = NODES.find((n) => n.id === edge.from)!;
                  const b = NODES.find((n) => n.id === edge.to)!;
                  const x = (a.x + b.x) / 2 + W / 2;
                  const y = (a.y + H + b.y) / 2;
                  return (
                    <span
                      key={edge.label}
                      className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2 rounded-md border px-2 py-0.5 text-[10.5px] font-semibold",
                        edge.label === "Yes" ? "border-brand/40 bg-[#0b1a12] text-brand-2" : "border-danger/40 bg-[#1c0d10] text-[#ff8a94]",
                      )}
                      style={{ left: x, top: y }}
                    >
                      {edge.label}
                    </span>
                  );
                })}

                {NODES.map((n) => {
                  const Icon = n.icon;
                  const isSelected = selected === n.id;
                  const isCurrent = running && TEST_PATH[runIndex] === n.id;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setSelected(n.id)}
                      className={cn(
                        "absolute flex items-center gap-3 rounded-xl border bg-panel px-3 text-left shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)] transition-all",
                        isSelected ? "border-brand ring-4 ring-brand/15" : "border-line-2 hover:border-[#3a4842]",
                        isCurrent && "scale-[1.03] border-brand ring-4 ring-brand/25",
                        visited.has(n.id) && !isCurrent && "border-brand/60",
                      )}
                      style={{ left: n.x, top: n.y, width: W, height: H }}
                    >
                      <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg border", KIND_STYLE[n.kind])}>
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-semibold text-fg">{n.title}</span>
                        <span className="block truncate text-[11px] text-muted">{n.detail}</span>
                      </span>
                      {visited.has(n.id) ? (
                        <span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-brand text-[#04210f]">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {node ? <Inspector node={node} onClose={() => setSelected(null)} /> : null}
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto p-4 lg:p-6">
          {tab === "executions" ? <Executions /> : null}
          {tab === "logs" ? <Logs /> : null}
          {tab === "analytics" ? <Analytics /> : null}
          {tab === "versions" ? <Versions /> : null}
        </div>
      )}
    </div>
  );
}

function Inspector({ node, onClose }: { node: FlowNode; onClose: () => void }) {
  const [weights, setWeights] = useState(CRITERIA.map((c) => c.weight));
  const [enabled, setEnabled] = useState(true);
  const total = weights.reduce((s, w) => s + w, 0);
  const Icon = node.icon;

  return (
    <aside aria-label="Step settings" className="hidden w-80 shrink-0 overflow-y-auto border-l border-line bg-panel lg:block">
      <div className="flex items-start gap-3 border-b border-line p-4">
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg border", KIND_STYLE[node.kind])}>
          <Icon className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-semibold">{node.title}</p>
          <p className="text-[11.5px] text-muted">{node.detail}</p>
        </div>
        <IconButton label="Close settings" onClick={onClose} className="size-7">
          <X className="size-4" />
        </IconButton>
      </div>

      <div className="space-y-5 p-4">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px]">Step enabled</p>
          <Toggle checked={enabled} onChange={setEnabled} label="Step enabled" />
        </div>

        {node.kind === "ai" ? (
          <>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Model</p>
              <select aria-label="Model" className="mt-2 h-9 w-full rounded-lg border border-line bg-panel-2 px-2.5 text-[12.5px] outline-none">
                <option>GPT-4o · lead scoring</option>
                <option>GPT-4o mini · fast</option>
              </select>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Scoring criteria</p>
                <span className={cn("text-[11px] font-medium", total === 100 ? "text-brand-2" : "text-warn")}>Total {total}%</span>
              </div>
              <ul className="mt-3 space-y-3.5">
                {CRITERIA.map((c, i) => (
                  <li key={c.label}>
                    <div className="flex justify-between text-[12px]">
                      <label htmlFor={`w-${i}`}>{c.label}</label>
                      <span className="text-muted">{weights[i]}%</span>
                    </div>
                    <input
                      id={`w-${i}`}
                      type="range"
                      min={0}
                      max={50}
                      value={weights[i]}
                      onChange={(e) => setWeights((prev) => prev.map((w, j) => (j === i ? Number(e.target.value) : w)))}
                      className="mt-1.5 w-full"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Score thresholds</p>
              <ul className="mt-2 space-y-1.5 text-[12px]">
                <li className="flex justify-between"><span>High score</span><Badge tone="green">≥ 70</Badge></li>
                <li className="flex justify-between"><span>Medium score</span><Badge tone="amber">40 – 69</Badge></li>
                <li className="flex justify-between"><span>Low score</span><Badge tone="red">&lt; 40</Badge></li>
              </ul>
            </div>
          </>
        ) : null}

        {node.kind === "condition" ? (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Rule</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <select aria-label="Field" className="h-9 rounded-lg border border-line bg-panel-2 px-2 text-[12px] outline-none"><option>Lead score</option></select>
              <select aria-label="Operator" className="h-9 rounded-lg border border-line bg-panel-2 px-2 text-[12px] outline-none"><option>≥</option><option>&gt;</option><option>=</option></select>
              <input aria-label="Value" defaultValue={70} className="h-9 rounded-lg border border-line bg-panel-2 px-2 text-[12px] outline-none" />
            </div>
            <p className="mt-3 text-[12px] text-muted">Leads that match go down the <span className="text-brand-2">Yes</span> branch. Everyone else is nurtured.</p>
          </div>
        ) : null}

        {node.kind !== "ai" && node.kind !== "condition" ? (
          <div className="space-y-3">
            <label className="block text-[12px]">
              <span className="text-muted">Step name</span>
              <input defaultValue={node.title} className="mt-1.5 h-9 w-full rounded-lg border border-line bg-panel-2 px-2.5 text-[12.5px] outline-none focus:border-brand/50" />
            </label>
            <label className="block text-[12px]">
              <span className="text-muted">Description</span>
              <textarea defaultValue={node.detail} rows={3} className="mt-1.5 w-full resize-none rounded-lg border border-line bg-panel-2 p-2.5 text-[12.5px] outline-none focus:border-brand/50" />
            </label>
            {node.title === "Send Email" ? (
              <label className="block text-[12px]">
                <span className="text-muted">Send from</span>
                <select className="mt-1.5 h-9 w-full rounded-lg border border-line bg-panel-2 px-2.5 text-[12.5px] outline-none">
                  <option>Lead owner (Gmail)</option>
                  <option>sales@apexsolutions.com</option>
                </select>
              </label>
            ) : null}
          </div>
        ) : null}

        <div className="rounded-lg border border-line bg-panel-2 p-3 text-[12px]">
          <p className="font-medium">Last 24 hours</p>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            <div><p className="text-[15px] font-semibold">312</p><p className="text-[10.5px] text-dim">runs</p></div>
            <div><p className="text-[15px] font-semibold text-brand-2">99.4%</p><p className="text-[10.5px] text-dim">success</p></div>
            <div><p className="text-[15px] font-semibold">0.6s</p><p className="text-[10.5px] text-dim">avg time</p></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Executions() {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-[12.5px]">
          <thead className="border-b border-line text-[11.5px] text-muted">
            <tr>
              {["Run ID", "Lead", "Score", "Result", "Duration", "Started", "Status"].map((h) => (
                <th key={h} className="px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {EXECUTIONS.map((e) => (
              <tr key={e.id} className="hover:bg-panel-2">
                <td className="px-4 py-3 font-mono text-[11.5px] text-muted">{e.id}</td>
                <td className="px-4 py-3">{e.lead}</td>
                <td className="px-4 py-3">{e.score || "—"}</td>
                <td className="px-4 py-3">{e.result}</td>
                <td className="px-4 py-3 text-muted">{e.duration}</td>
                <td className="px-4 py-3 text-muted">{e.time}</td>
                <td className="px-4 py-3">
                  <Badge tone={e.status === "success" ? "green" : "red"}>{e.status === "success" ? "Success" : "Failed"}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function Logs() {
  const lines = [
    ["10:42:07.112", "INFO", "trigger", "New lead captured · alex.johnson@technova.com"],
    ["10:42:07.540", "INFO", "score", "AI score 92 (title 25, size 18, industry 20, visits 14, email 9, form 6)"],
    ["10:42:07.981", "INFO", "crm", "Contact c1 updated · lifecycle → Sales Qualified"],
    ["10:42:08.004", "INFO", "check", "Condition score ≥ 70 → Yes"],
    ["10:42:08.612", "INFO", "email-hot", "Email queued via Gmail · template high-intent-v4"],
    ["10:42:08.701", "INFO", "task", "Task created for Sophia Taylor · due in 1h"],
    ["10:42:08.955", "INFO", "notify", "Slack message posted to #sales-priority"],
    ["10:09:31.220", "ERROR", "trigger", "Validation failed: invalid email unknown@temp-mail.io"],
  ];
  return (
    <Card className="overflow-x-auto p-4 font-mono text-[11.5px] leading-6">
      {lines.map(([time, level, step, msg]) => (
        <p key={time} className="whitespace-nowrap">
          <span className="text-dim">{time}</span>{" "}
          <span className={level === "ERROR" ? "text-danger" : "text-brand-2"}>{level.padEnd(5)}</span>{" "}
          <span className="text-info">[{step}]</span> <span className="text-fg/85">{msg}</span>
        </p>
      ))}
    </Card>
  );
}

function Analytics() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {[
        ["Runs (30 days)", "3,482"],
        ["Leads qualified", "1,204 · 34.6%"],
        ["Median duration", "1.9 s"],
      ].map(([k, v]) => (
        <Card key={k} className="p-4">
          <p className="text-xs text-muted">{k}</p>
          <p className="mt-2 text-xl font-semibold">{v}</p>
        </Card>
      ))}
      <Card className="p-5 lg:col-span-3">
        <p className="mb-4 text-[13px] font-semibold">Runs per day</p>
        <BarChart
          values={[88, 102, 96, 120, 131, 74, 69, 115, 128, 140, 133, 151, 92, 86]}
          labels={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"]}
        />
      </Card>
    </div>
  );
}

function Versions() {
  const versions = [
    ["v3.2", "Current", "Olivia Bennett", "May 28, 2025", "Raised hot-lead threshold to 70"],
    ["v3.1", "", "Sophia Taylor", "May 14, 2025", "Added Slack notification step"],
    ["v3.0", "", "Olivia Bennett", "Apr 30, 2025", "Switched scoring to GPT-4o"],
    ["v2.4", "", "Daniel Reyes", "Apr 02, 2025", "Nurture branch waits 2 days"],
  ];
  return (
    <Card className="divide-y divide-line">
      {versions.map(([v, tag, who, when, note]) => (
        <div key={v} className="flex flex-wrap items-center gap-4 px-4 py-3.5">
          <span className="font-mono text-[12.5px] font-semibold">{v}</span>
          {tag ? <Badge tone="green">{tag}</Badge> : null}
          <p className="min-w-0 flex-1 text-[12.5px]">{note}</p>
          <span className="text-[11.5px] text-muted">{who} · {when}</span>
          {!tag ? <Button size="sm">Restore</Button> : null}
        </div>
      ))}
    </Card>
  );
}
