"use client";

import { useState, type ReactNode } from "react";
import { Bell, Building2, Check, Copy, CreditCard, KeyRound, Plus, ShieldCheck, Users } from "lucide-react";
import { Avatar, Badge, Button, Card, PageHeader, Progress, Toggle, type Tone } from "@/components/ui";
import { TEAM } from "@/lib/data";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "general", label: "General", icon: Building2 },
  { id: "team", label: "Team & roles", icon: Users },
  { id: "billing", label: "Billing & usage", icon: CreditCard },
  { id: "api", label: "API keys", icon: KeyRound },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
] as const;

type Section = (typeof SECTIONS)[number]["id"];

const STATUS_TONE: Record<string, Tone> = { Active: "green", Away: "amber", Invited: "blue" };

export default function SettingsView() {
  const [section, setSection] = useState<Section>("general");

  return (
    <div className="mx-auto max-w-[1200px] space-y-5 p-4 lg:p-6">
      <PageHeader title="Settings" description="Manage your workspace, team, billing and developer access." />
      <div className="grid gap-5 md:grid-cols-[200px_1fr]">
        <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto md:flex-col">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              aria-current={section === id ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors",
                section === id ? "bg-panel-2 text-fg" : "text-muted hover:text-fg",
              )}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </nav>

        <div className="min-w-0 space-y-4">
          {section === "general" ? <General /> : null}
          {section === "team" ? <Team /> : null}
          {section === "billing" ? <Billing /> : null}
          {section === "api" ? <ApiKeys /> : null}
          {section === "notifications" ? <Notifications /> : null}
          {section === "security" ? <Security /> : null}
        </div>
      </div>
    </div>
  );
}

function Panel({ title, description, children, footer }: { title: string; description?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <Card>
      <div className="border-b border-line px-5 py-4">
        <h2 className="text-[14px] font-semibold">{title}</h2>
        {description ? <p className="mt-0.5 text-[12px] text-muted">{description}</p> : null}
      </div>
      <div className="p-5">{children}</div>
      {footer ? <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div> : null}
    </Card>
  );
}

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="text-[12px] text-muted">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint ? <span className="mt-1 block text-[11px] text-dim">{hint}</span> : null}
    </label>
  );
}

const inputClass = "h-9 w-full rounded-lg border border-line bg-panel-2 px-3 text-[13px] outline-none focus:border-brand/50";

function General() {
  const [saved, setSaved] = useState(false);
  return (
    <Panel
      title="Workspace"
      description="Basic details shown to your team and in customer-facing messages."
      footer={
        <Button variant="primary" onClick={() => setSaved(true)}>
          {saved ? <><Check className="size-4" /> Saved</> : "Save changes"}
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Workspace name"><input defaultValue="Apex Solutions" className={inputClass} /></Field>
        <Field label="Workspace URL" hint="Used for your help center and booking links">
          <input defaultValue="apex.nexaflow.app" className={inputClass} />
        </Field>
        <Field label="Default time zone">
          <select className={inputClass} defaultValue="PST">
            <option value="PST">Pacific Time (UTC-8)</option>
            <option value="EST">Eastern Time (UTC-5)</option>
            <option value="GMT">London (UTC+0)</option>
            <option value="PKT">Karachi (UTC+5)</option>
          </select>
        </Field>
        <Field label="AI reply tone">
          <select className={inputClass} defaultValue="friendly">
            <option value="friendly">Friendly & concise</option>
            <option value="formal">Formal</option>
            <option value="playful">Playful</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Business context for AI" hint="NexaFlow adds this to every AI agent's instructions.">
            <textarea
              rows={3}
              defaultValue="Apex Solutions sells consumer electronics online in the US, UK and Canada. Escalate refunds over $500 to a human."
              className="w-full resize-none rounded-lg border border-line bg-panel-2 p-3 text-[13px] outline-none focus:border-brand/50"
            />
          </Field>
        </div>
      </div>
    </Panel>
  );
}

function Team() {
  const [members, setMembers] = useState(TEAM);
  return (
    <Panel
      title="Team & roles"
      description="Control who can build workflows, manage agents and see revenue data."
      footer={<Button variant="primary"><Plus className="size-4" /> Invite member</Button>}
    >
      <div className="-mx-5 -my-5 overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-[12.5px]">
          <thead className="border-b border-line text-[11.5px] text-muted">
            <tr>
              {["Member", "Role", "Status", "Last active"].map((h) => (
                <th key={h} className="px-5 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {members.map((m) => (
              <tr key={m.email}>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-2.5">
                    <Avatar name={m.name} size={30} />
                    <span>
                      <span className="block font-medium">{m.name}</span>
                      <span className="block text-[11px] text-dim">{m.email}</span>
                    </span>
                  </span>
                </td>
                <td className="px-5 py-3">
                  <select
                    aria-label={`Role for ${m.name}`}
                    value={m.role}
                    disabled={m.role === "Admin" && m.name === "Olivia Bennett"}
                    onChange={(e) => setMembers((prev) => prev.map((x) => (x.email === m.email ? { ...x, role: e.target.value } : x)))}
                    className="h-8 rounded-md border border-line bg-panel-2 px-2 text-[12px] outline-none disabled:opacity-60"
                  >
                    {["Admin", "Manager", "Sales", "Support", "Analyst", "Viewer"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </td>
                <td className="px-5 py-3"><Badge tone={STATUS_TONE[m.status]}>{m.status}</Badge></td>
                <td className="px-5 py-3 text-muted">{m.lastActive}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function Billing() {
  const usage = [
    { label: "AI credits", used: 12640, limit: 25000 },
    { label: "Voice minutes", used: 3120, limit: 5000 },
    { label: "Seats", used: 6, limit: 10 },
    { label: "Knowledge base storage (GB)", used: 4.2, limit: 20 },
  ];
  return (
    <>
      <Panel title="Current plan">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-[16px] font-semibold">
              Enterprise <Badge tone="green">Annual</Badge>
            </p>
            <p className="mt-1 text-[12.5px] text-muted">$1,490 / month · renews on Jan 14, 2026</p>
          </div>
          <div className="flex gap-2">
            <Button>Manage payment</Button>
            <Button variant="primary">Upgrade</Button>
          </div>
        </div>
      </Panel>
      <Panel title="Usage this cycle" description="Resets on the 14th of each month.">
        <ul className="grid gap-5 sm:grid-cols-2">
          {usage.map((u) => {
            const pct = (u.used / u.limit) * 100;
            return (
              <li key={u.label}>
                <div className="flex justify-between text-[12.5px]">
                  <span>{u.label}</span>
                  <span className="text-muted">
                    {u.used.toLocaleString()} / {u.limit.toLocaleString()}
                  </span>
                </div>
                <Progress value={pct} tone={pct > 80 ? "amber" : "green"} className="mt-2" />
              </li>
            );
          })}
        </ul>
      </Panel>
      <Panel title="Invoices">
        <ul className="divide-y divide-line text-[12.5px]">
          {["Nov 14, 2025", "Oct 14, 2025", "Sep 14, 2025"].map((d) => (
            <li key={d} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
              <span>{d}</span>
              <span className="text-muted">$1,490.00</span>
              <Badge tone="green">Paid</Badge>
              <button type="button" className="text-brand-2 hover:underline">Download</button>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

function ApiKeys() {
  const [copied, setCopied] = useState<string | null>(null);
  const keys = [
    { name: "Production", key: "nf_live_8c2f••••••••••••3a91", created: "Mar 2, 2025", lastUsed: "Just now" },
    { name: "Staging", key: "nf_test_41d9••••••••••••b07e", created: "Mar 2, 2025", lastUsed: "2 d ago" },
  ];
  return (
    <Panel
      title="API keys"
      description="Use these keys to call the NexaFlow API from your own systems. Keep them secret."
      footer={<Button variant="primary"><Plus className="size-4" /> Create key</Button>}
    >
      <ul className="space-y-3">
        {keys.map((k) => (
          <li key={k.name} className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-panel-2 p-3">
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium">{k.name}</p>
              <p className="mt-0.5 font-mono text-[12px] text-muted">{k.key}</p>
            </div>
            <span className="text-[11.5px] text-dim">Created {k.created} · used {k.lastUsed}</span>
            <Button
              size="sm"
              onClick={() => {
                setCopied(k.name);
                setTimeout(() => setCopied(null), 1500);
              }}
            >
              {copied === k.name ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied === k.name ? "Copied" : "Copy"}
            </Button>
            <Button size="sm" variant="danger">Revoke</Button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Notifications() {
  const [prefs, setPrefs] = useState({
    hotLead: true,
    escalation: true,
    workflowFail: true,
    dailyDigest: false,
    weeklyReport: true,
    billing: true,
  });
  const rows: { key: keyof typeof prefs; label: string; detail: string }[] = [
    { key: "hotLead", label: "Hot lead detected", detail: "A lead scores 70 or higher" },
    { key: "escalation", label: "Conversation escalated", detail: "AI hands a conversation to a human" },
    { key: "workflowFail", label: "Workflow failure", detail: "A workflow run fails or times out" },
    { key: "dailyDigest", label: "Daily digest", detail: "Summary of yesterday's activity at 8 AM" },
    { key: "weeklyReport", label: "Weekly performance report", detail: "Revenue, funnel and AI metrics every Monday" },
    { key: "billing", label: "Billing alerts", detail: "Usage reaches 80% of a plan limit" },
  ];
  return (
    <Panel title="Notifications" description="Choose what you hear about by email and in the app.">
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.key} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
            <div>
              <p className="text-[13px]">{r.label}</p>
              <p className="text-[11.5px] text-dim">{r.detail}</p>
            </div>
            <Toggle label={r.label} checked={prefs[r.key]} onChange={(v) => setPrefs((p) => ({ ...p, [r.key]: v }))} />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Security() {
  const [sso, setSso] = useState(true);
  const [mfa, setMfa] = useState(true);
  return (
    <Panel title="Security" description="Protect access to your workspace and customer data.">
      <ul className="divide-y divide-line">
        <li className="flex items-center justify-between gap-4 pb-3">
          <div>
            <p className="text-[13px]">Single sign-on (SAML)</p>
            <p className="text-[11.5px] text-dim">Okta connected · enforced for all members</p>
          </div>
          <Toggle label="Single sign-on" checked={sso} onChange={setSso} />
        </li>
        <li className="flex items-center justify-between gap-4 py-3">
          <div>
            <p className="text-[13px]">Require two-factor authentication</p>
            <p className="text-[11.5px] text-dim">Members without 2FA are asked to set it up at next login</p>
          </div>
          <Toggle label="Require two-factor authentication" checked={mfa} onChange={setMfa} />
        </li>
        <li className="flex items-center justify-between gap-4 pt-3">
          <div>
            <p className="text-[13px]">Data retention</p>
            <p className="text-[11.5px] text-dim">Delete conversation transcripts after</p>
          </div>
          <select className="h-8 rounded-md border border-line bg-panel-2 px-2 text-[12px] outline-none" defaultValue="365">
            <option value="90">90 days</option>
            <option value="365">1 year</option>
            <option value="0">Never</option>
          </select>
        </li>
      </ul>
    </Panel>
  );
}
