"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Badge, Button, Card, CardHeader, Delta, PageHeader, Progress, Segmented } from "@/components/ui";
import { AreaChart, BarChart } from "@/components/ui/charts";
import { REVENUE } from "@/lib/data";

type Range = keyof typeof REVENUE;

const KPI_BY_RANGE: Record<Range, { label: string; value: string; delta: number; invert?: boolean }[]> = {
  "7d": [
    { label: "Recurring revenue", value: "$64.3K", delta: 6.2 },
    { label: "AI tasks processed", value: "512K", delta: 9.8 },
    { label: "Lead → meeting rate", value: "12.9%", delta: 1.1 },
    { label: "Cost per workflow", value: "$0.04", delta: -8.0, invert: true },
  ],
  "30d": [
    { label: "Recurring revenue", value: "$284.6K", delta: 18.2 },
    { label: "AI tasks processed", value: "2.1M", delta: 31.0 },
    { label: "Lead → meeting rate", value: "12.7%", delta: 2.4 },
    { label: "Cost per workflow", value: "$0.04", delta: -12.0, invert: true },
  ],
  "90d": [
    { label: "Recurring revenue", value: "$812.9K", delta: 41.5 },
    { label: "AI tasks processed", value: "5.8M", delta: 58.3 },
    { label: "Lead → meeting rate", value: "11.8%", delta: 3.9 },
    { label: "Cost per workflow", value: "$0.05", delta: -21.0, invert: true },
  ],
};

const AI_METRICS = [
  { label: "Task accuracy", value: "96.8%", progress: 96.8, tone: "green" as const },
  { label: "Avg. latency", value: "1.4 s", progress: 72, tone: "green" as const },
  { label: "Escalation to human", value: "3.1%", progress: 3.1, tone: "amber" as const },
  { label: "Tokens this month", value: "418M / 600M", progress: 70, tone: "blue" as const },
];

const CHANNELS = [
  { name: "Live Chat", volume: "11,240", resolution: 93, csat: 4.7, response: "38s" },
  { name: "Email", volume: "7,310", resolution: 86, csat: 4.5, response: "11m" },
  { name: "WhatsApp", volume: "4,920", resolution: 91, csat: 4.7, response: "52s" },
  { name: "Voice", volume: "2,890", resolution: 89, csat: 4.6, response: "Instant" },
  { name: "Instagram", volume: "1,122", resolution: 84, csat: 4.4, response: "2m" },
];

const REGIONS = [
  { region: "US East", uptime: 99.9 },
  { region: "EU West", uptime: 99.8 },
  { region: "APAC", uptime: 99.5 },
  { region: "LATAM", uptime: 98.9 },
];

export default function AnalyticsView() {
  const [range, setRange] = useState<Range>("30d");
  const data = REVENUE[range];

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Revenue & Performance"
        description="Business outcomes and AI system health in one place."
        actions={
          <>
            <Segmented
              value={range}
              onChange={setRange}
              options={[
                { value: "7d", label: "7 days" },
                { value: "30d", label: "30 days" },
                { value: "90d", label: "90 days" },
              ]}
            />
            <Button>
              <Download className="size-4" /> Export
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_BY_RANGE[range].map((k) => (
          <Card key={k.label} className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted">{k.label}</p>
              <Delta value={k.delta} invert={k.invert} />
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{k.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Revenue vs. forecast"
            description="Thousands of USD"
            action={
              <div className="flex gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-brand" />Actual</span>
                <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 bg-muted" />Forecast</span>
              </div>
            }
          />
          <div className="p-5 pt-4">
            <AreaChart
              key={range}
              labels={[...data.labels]}
              format={(v) => `$${v}K`}
              series={[
                { name: "Actual", values: [...data.actual], color: "#22c55e" },
                { name: "Forecast", values: [...data.forecast], color: "#8b9792", dashed: true },
              ]}
            />
          </div>
        </Card>

        <Card>
          <CardHeader title="AI metrics" description="Across all models in production" />
          <ul className="space-y-4 p-5">
            {AI_METRICS.map((m) => (
              <li key={m.label}>
                <div className="flex justify-between text-[12.5px]">
                  <span className="text-muted">{m.label}</span>
                  <span className="font-medium">{m.value}</span>
                </div>
                <Progress value={m.progress} tone={m.tone} className="mt-2" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Weekly active users" description="Team members using NexaFlow" />
          <div className="p-5 pt-6">
            <BarChart
              values={[412, 438, 461, 455, 490, 512, 498, 534, 561, 587, 602, 640]}
              labels={["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"]}
            />
          </div>
        </Card>

        <Card>
          <CardHeader title="System performance" description="Uptime by region, last 30 days" />
          <ul className="space-y-4 p-5">
            {REGIONS.map((r) => (
              <li key={r.region}>
                <div className="flex justify-between text-[12.5px]">
                  <span>{r.region}</span>
                  <span className={r.uptime >= 99.5 ? "text-brand-2" : "text-warn"}>{r.uptime}%</span>
                </div>
                <div className="mt-2 flex gap-[3px]" aria-hidden="true">
                  {Array.from({ length: 30 }, (_, i) => {
                    const incident = (r.uptime < 99 && (i === 11 || i === 23)) || (r.uptime < 99.6 && r.uptime >= 99 && i === 17);
                    return <span key={i} className={`h-6 flex-1 rounded-sm ${incident ? "bg-warn" : "bg-brand/70"}`} />;
                  })}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardHeader title="Channel performance" className="pb-3" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[12.5px]">
            <thead className="border-y border-line text-[11.5px] text-muted">
              <tr>
                {["Channel", "Conversations", "AI resolution", "CSAT", "First response"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {CHANNELS.map((c) => (
                <tr key={c.name} className="hover:bg-panel-2">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3">{c.volume}</td>
                  <td className="w-56 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Progress value={c.resolution} className="flex-1" />
                      <span className="w-9 text-right text-[11.5px] text-muted">{c.resolution}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={c.csat >= 4.6 ? "green" : "amber"}>{c.csat} / 5</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted">{c.response}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
