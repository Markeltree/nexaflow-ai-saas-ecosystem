import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MessagesSquare, Plus, Smile, Sparkles, Workflow } from "lucide-react";
import { Avatar, Badge, Button, Card, CardHeader, Delta, PageHeader, Progress, StatusDot } from "@/components/ui";
import { AreaChart, Donut, Sparkline } from "@/components/ui/charts";
import { CHANNEL_TONE, CONVERSATIONS, CONVERSATION_SERIES, DAYS_30, VOICE_AGENTS, WORKFLOWS } from "@/lib/data";
import { formatNumber } from "@/lib/utils";
import { buttonClass } from "@/lib/button";

export const metadata: Metadata = { title: "Overview" };

const KPIS = [
  { label: "Total Conversations", value: "27,482", delta: 12.4, icon: MessagesSquare, spark: [12, 14, 13, 16, 15, 18, 17, 20, 22, 21, 24] },
  { label: "Resolved by AI", value: "24,651", delta: 8.7, icon: Sparkles, spark: [10, 12, 12, 14, 15, 15, 17, 18, 20, 21, 22], note: "89.7% of total" },
  { label: "Avg. Response Time", value: "2m 47s", delta: -18.2, invert: true, icon: Clock, spark: [30, 28, 29, 25, 24, 22, 21, 19, 18, 17, 16] },
  { label: "Customer Satisfaction", value: "4.6 / 5", delta: 0.3, suffix: "", icon: Smile, spark: [4.2, 4.3, 4.3, 4.4, 4.4, 4.5, 4.4, 4.5, 4.6, 4.6, 4.6] },
];

const CHANNELS = [
  { label: "Live Chat", value: 11240, color: "#22c55e" },
  { label: "Email", value: 7310, color: "#5b8def" },
  { label: "WhatsApp", value: 4920, color: "#2dd4bf" },
  { label: "Voice", value: 2890, color: "#f5a524" },
  { label: "Instagram", value: 1122, color: "#a78bfa" },
];

const FUNNEL = [
  { label: "Leads captured", value: 4820 },
  { label: "AI qualified", value: 2140 },
  { label: "Meetings booked", value: 612 },
  { label: "Proposals sent", value: 248 },
  { label: "Won", value: 94 },
];

export default function OverviewPage() {
  const totalChannels = CHANNELS.reduce((s, c) => s + c.value, 0);

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Good morning, Olivia"
        description="Here's what your AI operations handled in the last 30 days."
        actions={
          <>
            <Button>
              <Calendar className="size-4" /> May 1 – May 30, 2025
            </Button>
            <Link href="/workflows/lead-qualification" className={buttonClass("primary")}>
              <Plus className="size-4" /> New workflow
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="p-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-xs font-medium text-muted">
                  <span className="grid size-6 place-items-center rounded-md bg-brand/10 text-brand">
                    <Icon className="size-3.5" />
                  </span>
                  {kpi.label}
                </p>
                <Delta value={kpi.delta} invert={kpi.invert} suffix={kpi.suffix} />
              </div>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-2xl font-semibold tracking-tight">{kpi.value}</p>
                  <p className="mt-0.5 text-[11px] text-dim">{kpi.note ?? "vs. previous 30 days"}</p>
                </div>
                <Sparkline values={kpi.spark} className="max-w-24" />
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Conversation volume"
            description="Resolved by AI vs. handed to a human"
            action={
              <div className="flex gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-brand" />AI resolved</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-info" />Human</span>
              </div>
            }
          />
          <div className="p-5 pt-4">
            <AreaChart
              labels={DAYS_30}
              series={[
                { name: "AI resolved", values: CONVERSATION_SERIES.ai, color: "#22c55e" },
                { name: "Human", values: CONVERSATION_SERIES.human, color: "#5b8def" },
              ]}
            />
          </div>
        </Card>

        <Card>
          <CardHeader title="Channel mix" description="Conversations by channel" />
          <div className="flex flex-col items-center gap-5 p-5 sm:flex-row xl:flex-col 2xl:flex-row">
            <Donut segments={CHANNELS} centerValue={formatNumber(totalChannels)} centerLabel="conversations" />
            <ul className="w-full space-y-2.5">
              {CHANNELS.map((c) => (
                <li key={c.label} className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2 text-muted">
                    <span className="size-2 rounded-full" style={{ background: c.color }} />
                    {c.label}
                  </span>
                  <span className="font-medium">{Math.round((c.value / totalChannels) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader
            title="Recent conversations"
            action={<Link href="/conversations" className="text-xs text-brand-2 hover:underline">View all</Link>}
          />
          <ul className="mt-2 divide-y divide-line">
            {CONVERSATIONS.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link href="/conversations" className="flex items-center gap-3 px-5 py-2.5 hover:bg-panel-2">
                  <Avatar name={c.name} size={30} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-medium">{c.name}</p>
                    <p className="truncate text-[11.5px] text-muted">{c.subject}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge tone={CHANNEL_TONE[c.channel]}>{c.channel}</Badge>
                    <span className="text-[10.5px] text-dim">{c.time} ago</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader
            title="Active workflows"
            action={<Link href="/workflows" className="text-xs text-brand-2 hover:underline">Manage</Link>}
          />
          <ul className="mt-2 divide-y divide-line">
            {WORKFLOWS.filter((w) => w.active).slice(0, 5).map((w) => (
              <li key={w.id}>
                <Link href={`/workflows/${w.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-panel-2">
                  <span className="grid size-8 place-items-center rounded-lg border border-line-2 bg-panel-2 text-brand">
                    <Workflow className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-medium">{w.name}</p>
                    <p className="text-[11px] text-dim">{formatNumber(w.runs)} runs · {w.lastRun}</p>
                  </div>
                  <span className="text-xs font-medium text-brand-2">{w.success}%</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="lg:col-span-2 xl:col-span-1">
          <CardHeader
            title="Voice agents"
            description="Live status today"
            action={<Link href="/voice-agents" className="text-xs text-brand-2 hover:underline">Open</Link>}
          />
          <ul className="mt-3 space-y-3 px-5 pb-5">
            {VOICE_AGENTS.map((a) => (
              <li key={a.id} className="rounded-lg border border-line bg-panel-2 p-3">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-[12.5px] font-medium">
                    <StatusDot tone={a.active ? "green" : "gray"} pulse={a.active} />
                    {a.name} <span className="font-normal text-dim">· {a.role}</span>
                  </p>
                  <span className="text-[11px] text-muted">{a.callsToday} calls</span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <Progress value={a.resolution} className="flex-1" />
                  <span className="text-[11px] text-muted">{a.resolution}% resolved</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Lead funnel"
          description="From first touch to closed-won, last 30 days"
          action={<Link href="/analytics" className="inline-flex items-center gap-1 text-xs text-brand-2 hover:underline">Full analytics <ArrowRight className="size-3" /></Link>}
        />
        <div className="grid gap-3 p-5 sm:grid-cols-5">
          {FUNNEL.map((step, i) => (
            <div key={step.label} className="rounded-lg border border-line bg-panel-2 p-3.5">
              <p className="text-[11.5px] text-muted">{step.label}</p>
              <p className="mt-1 text-xl font-semibold">{formatNumber(step.value)}</p>
              <Progress value={(step.value / FUNNEL[0].value) * 100} className="mt-3" />
              <p className="mt-1.5 text-[10.5px] text-dim">
                {i === 0 ? "100%" : `${Math.round((step.value / FUNNEL[i - 1].value) * 100)}% of previous`}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
