"use client";

import { useState } from "react";
import { Ellipsis, Plus, Sparkles } from "lucide-react";
import { Badge, Button, Card, CardHeader, Delta, IconButton, PageHeader, Progress, Segmented, type Tone } from "@/components/ui";
import { AreaChart } from "@/components/ui/charts";
import { CAMPAIGNS, CHANNEL_TONE, DAYS_30 } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

const STATUS_TONE: Record<string, Tone> = { Active: "green", Scheduled: "blue", Completed: "gray", Draft: "amber" };
type Filter = "all" | "Active" | "Scheduled" | "Completed" | "Draft";

export default function CampaignsView() {
  const [filter, setFilter] = useState<Filter>("all");
  const rows = CAMPAIGNS.filter((c) => filter === "all" || c.status === filter);

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Campaigns"
        description="Reach leads and customers across email, SMS, WhatsApp and voice."
        actions={
          <>
            <Button>
              <Sparkles className="size-4" /> Write with AI
            </Button>
            <Button variant="primary">
              <Plus className="size-4" /> New campaign
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Messages sent", "32,816", 14.2],
          ["Avg. open rate", "52.7%", 6.1],
          ["Avg. reply rate", "11.9%", 2.4],
          ["Conversions", "1,291", 18.9],
        ].map(([label, value, delta]) => (
          <Card key={label as string} className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted">{label}</p>
              <Delta value={delta as number} />
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader title="Engagement" description="Opens and replies across all active campaigns" />
        <div className="p-5 pt-4">
          <AreaChart
            height={200}
            labels={DAYS_30}
            series={[
              { name: "Opens", values: DAYS_30.map((_, i) => Math.round(820 + i * 22 + Math.sin(i * 0.8) * 140)), color: "#22c55e" },
              { name: "Replies", values: DAYS_30.map((_, i) => Math.round(160 + i * 6 + Math.cos(i * 0.6) * 40)), color: "#a78bfa" },
            ]}
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
          <h2 className="text-[13.5px] font-semibold">All campaigns</h2>
          <Segmented
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "All" },
              { value: "Active", label: "Active" },
              { value: "Scheduled", label: "Scheduled" },
              { value: "Completed", label: "Completed" },
              { value: "Draft", label: "Draft" },
            ]}
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-[12.5px]">
            <thead className="border-b border-line text-[11.5px] text-muted">
              <tr>
                {["Campaign", "Channel", "Status", "Audience", "Delivery", "Open rate", "Reply rate", "Conversions", ""].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((c) => (
                <tr key={c.id} className="hover:bg-panel-2">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3"><Badge tone={CHANNEL_TONE[c.channel]}>{c.channel}</Badge></td>
                  <td className="px-4 py-3"><Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge></td>
                  <td className="px-4 py-3">{c.audience ? formatNumber(c.audience) : "—"}</td>
                  <td className="w-40 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Progress value={c.progress} className="flex-1" />
                      <span className="w-9 text-right text-[11px] text-muted">{c.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{c.open ? `${c.open}%` : "—"}</td>
                  <td className="px-4 py-3">{c.reply ? `${c.reply}%` : "—"}</td>
                  <td className="px-4 py-3 font-medium">{c.conversions ? formatNumber(c.conversions) : "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <IconButton label={`More actions for ${c.name}`}><Ellipsis className="size-4" /></IconButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
