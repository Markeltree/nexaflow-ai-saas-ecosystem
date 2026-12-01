"use client";

import { useEffect, useState } from "react";
import {
  Bot,
  Globe,
  Headphones,
  Mic,
  MicOff,
  PhoneForwarded,
  PhoneIncoming,
  PhoneOff,
  PhoneOutgoing,
  Play,
  Plus,
} from "lucide-react";
import { Avatar, Badge, Button, Card, CardHeader, PageHeader, Progress, StatusDot, Toggle, type Tone } from "@/components/ui";
import { Waveform } from "@/components/ui/charts";
import { LIVE_TRANSCRIPT, RECENT_CALLS, VOICE_AGENTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const OUTCOME_TONE: Record<string, Tone> = {
  "Meeting booked": "green",
  Resolved: "green",
  Qualified: "blue",
  "Escalated to human": "amber",
  Voicemail: "gray",
};

export default function VoiceAgentsView() {
  const [agents, setAgents] = useState(VOICE_AGENTS);
  const [lines, setLines] = useState(2);
  const [seconds, setSeconds] = useState(94);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setSeconds((s) => s + 1);
      setLines((l) => (l < LIVE_TRANSCRIPT.length ? l + (Math.random() > 0.75 ? 1 : 0) : l));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Voice Agents"
        description="AI agents that answer, qualify and book meetings over the phone, 24/7."
        actions={
          <>
            <Button>
              <Headphones className="size-4" /> Test call
            </Button>
            <Button variant="primary">
              <Plus className="size-4" /> New agent
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Calls today", "556"],
          ["Avg. handle time", "2m 38s"],
          ["Resolved without a human", "89.1%"],
          ["Meetings booked", "54"],
        ].map(([k, v]) => (
          <Card key={k} className="p-4">
            <p className="text-xs text-muted">{k}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{v}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_400px]">
        <div className="grid gap-4 md:grid-cols-2">
          {agents.map((a) => (
            <Card key={a.id} className="p-4">
              <div className="flex items-start gap-3">
                <span className={cn("grid size-11 place-items-center rounded-xl border", a.active ? "border-brand/30 bg-brand/10 text-brand" : "border-line-2 bg-panel-2 text-dim")}>
                  <Bot className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-[14px] font-semibold">
                    {a.name}
                    <StatusDot tone={a.active ? "green" : "gray"} pulse={a.active} />
                  </p>
                  <p className="text-[12px] text-muted">{a.role}</p>
                </div>
                <Toggle
                  label={`${a.active ? "Pause" : "Activate"} ${a.name}`}
                  checked={a.active}
                  onChange={(next) => setAgents((prev) => prev.map((x) => (x.id === a.id ? { ...x, active: next } : x)))}
                />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-dim">
                <Mic className="size-3.5" /> {a.voice}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-dim">
                <Globe className="size-3.5" /> {a.languages.join(", ")}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-line bg-panel-2 p-3 text-center">
                <div><p className="text-[15px] font-semibold">{a.active ? a.callsToday : 0}</p><p className="text-[10.5px] text-dim">calls today</p></div>
                <div><p className="text-[15px] font-semibold">{a.avgDuration}</p><p className="text-[10.5px] text-dim">avg. call</p></div>
                <div><p className="text-[15px] font-semibold">{a.booked}</p><p className="text-[10.5px] text-dim">booked</p></div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Progress value={a.resolution} className="flex-1" />
                <span className="text-[11px] text-muted">{a.resolution}% resolution</span>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" className="flex-1">Configure</Button>
                <Button size="sm" variant="ghost"><Play className="size-3.5" /> Preview voice</Button>
              </div>
            </Card>
          ))}
        </div>

        <Card className="flex flex-col">
          <div className="flex items-center justify-between border-b border-line p-4">
            <div className="flex items-center gap-3">
              <Avatar name="Rachel Moore" size={36} />
              <div>
                <p className="text-[13px] font-semibold">Rachel Moore</p>
                <p className="flex items-center gap-1.5 text-[11.5px] text-muted">
                  <PhoneIncoming className="size-3.5 text-brand" /> Inbound · with Ava
                </p>
              </div>
            </div>
            <div className="text-right">
              <Badge tone="green">
                <StatusDot pulse /> Live
              </Badge>
              <p className="mt-1 font-mono text-[12px] text-muted">{mm}:{ss}</p>
            </div>
          </div>

          <div className="flex items-center justify-center border-b border-line bg-panel-2 py-5">
            <Waveform active={!muted} />
          </div>

          <ol className="max-h-80 flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {LIVE_TRANSCRIPT.slice(0, lines).map((line, i) => (
              <li key={i} className={cn("text-[12.5px] leading-relaxed", line.from === "agent" ? "text-fg/90" : "text-muted")}>
                <span className={cn("mr-1.5 text-[10.5px] font-semibold uppercase", line.from === "agent" ? "text-brand-2" : "text-info")}>
                  {line.from === "agent" ? "Ava" : "Caller"}
                </span>
                {line.text}
              </li>
            ))}
          </ol>

          <div className="space-y-2 border-t border-line p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Detected</p>
            <div className="flex flex-wrap gap-1.5">
              <Badge tone="blue">Intent: Pricing</Badge>
              <Badge tone="green">Sentiment: Positive</Badge>
              <Badge>~600 calls / week</Badge>
            </div>
            <div className="flex gap-2 pt-2">
              <Button size="sm" className="flex-1" onClick={() => setMuted((m) => !m)}>
                {muted ? <MicOff className="size-3.5" /> : <Mic className="size-3.5" />} {muted ? "Unmute" : "Listen"}
              </Button>
              <Button size="sm" className="flex-1"><PhoneForwarded className="size-3.5" /> Take over</Button>
              <Button size="sm" variant="danger"><PhoneOff className="size-3.5" /></Button>
            </div>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardHeader title="Recent calls" className="pb-3" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[12.5px]">
            <thead className="border-y border-line text-[11.5px] text-muted">
              <tr>
                {["Caller", "Agent", "Direction", "Duration", "Outcome", "Sentiment", "Time"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {RECENT_CALLS.map((c) => (
                <tr key={c.id} className="hover:bg-panel-2">
                  <td className="px-4 py-3 font-medium">{c.caller}</td>
                  <td className="px-4 py-3">{c.agent}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1.5 text-muted">
                      {c.direction === "Inbound" ? <PhoneIncoming className="size-3.5" /> : <PhoneOutgoing className="size-3.5" />}
                      {c.direction}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">{c.duration}</td>
                  <td className="px-4 py-3"><Badge tone={OUTCOME_TONE[c.outcome]}>{c.outcome}</Badge></td>
                  <td className="px-4 py-3 text-muted">{c.sentiment}</td>
                  <td className="px-4 py-3 text-muted">{c.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
