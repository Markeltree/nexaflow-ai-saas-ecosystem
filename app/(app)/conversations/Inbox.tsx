"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Bot,
  CheckCheck,
  CircleCheck,
  Clock,
  Download,
  Filter,
  Package,
  Paperclip,
  RefreshCw,
  Send,
  Smile,
  Sparkles,
  UserRound,
  Wand2,
} from "lucide-react";
import { Avatar, Badge, Button, IconButton, SearchInput, Segmented } from "@/components/ui";
import { CHANNEL_TONE, CONVERSATIONS, type Conversation, type Message } from "@/lib/data";
import { CURRENT_USER } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Status = Conversation["status"];

export default function Inbox() {
  const [threads, setThreads] = useState(CONVERSATIONS);
  const [status, setStatus] = useState<Status>("open");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(CONVERSATIONS[0].id);
  const [mobileThread, setMobileThread] = useState(false);
  const [composer, setComposer] = useState("");
  const [mode, setMode] = useState<"reply" | "note">("reply");
  const [doneSteps, setDoneSteps] = useState<Record<string, boolean>>({ "t1-0": true });

  const counts = useMemo(
    () => ({
      open: threads.filter((t) => t.status === "open").length,
      snoozed: threads.filter((t) => t.status === "snoozed").length,
      closed: threads.filter((t) => t.status === "closed").length,
    }),
    [threads],
  );

  const visible = threads.filter(
    (t) => t.status === status && `${t.name} ${t.subject} ${t.preview}`.toLowerCase().includes(query.toLowerCase()),
  );
  const selected = threads.find((t) => t.id === selectedId) ?? threads[0];

  const update = (id: string, patch: Partial<Conversation>) =>
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  const send = () => {
    const text = composer.trim();
    if (!text) return;
    const message: Message = {
      id: `m${Date.now()}`,
      from: mode === "note" ? "note" : "agent",
      text,
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    };
    update(selected.id, { messages: [...selected.messages, message], preview: mode === "note" ? selected.preview : text });
    setComposer("");
  };

  return (
    <div className="flex h-[calc(100vh-56px)] min-h-[560px]">
      {/* Thread list */}
      <section
        aria-label="Conversations"
        className={cn("flex w-full flex-col border-r border-line bg-panel md:w-80 md:shrink-0", mobileThread && "hidden md:flex")}
      >
        <div className="space-y-3 border-b border-line p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-[15px] font-semibold">AI Support Inbox</h1>
            <IconButton label="Filter">
              <Filter className="size-4" />
            </IconButton>
          </div>
          <SearchInput value={query} onChange={setQuery} placeholder="Search conversations…" />
          <Segmented
            className="w-full [&>button]:flex-1 [&>button]:justify-center"
            value={status}
            onChange={setStatus}
            options={[
              { value: "open", label: "Open", count: counts.open },
              { value: "snoozed", label: "Snoozed", count: counts.snoozed },
              { value: "closed", label: "Closed", count: counts.closed },
            ]}
          />
        </div>
        <ul className="flex-1 overflow-y-auto">
          {visible.length === 0 ? <li className="p-8 text-center text-[13px] text-muted">No conversations here.</li> : null}
          {visible.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(t.id);
                  setMobileThread(true);
                  if (t.unread) update(t.id, { unread: false });
                }}
                className={cn(
                  "flex w-full gap-3 border-b border-line px-4 py-3 text-left transition-colors",
                  t.id === selected.id ? "bg-brand/[0.07] shadow-[inset_2px_0_0_#22c55e]" : "hover:bg-panel-2",
                )}
              >
                <Avatar name={t.name} size={34} online={t.channel === "Live Chat" && t.status === "open"} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className={cn("truncate text-[13px]", t.unread ? "font-semibold text-fg" : "font-medium text-fg/90")}>{t.name}</p>
                    <span className="shrink-0 text-[10.5px] text-dim">{t.time}</span>
                  </div>
                  <p className="truncate text-[12px] text-fg/80">{t.subject}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <p className="truncate text-[11.5px] text-dim">{t.preview}</p>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <Badge tone={CHANNEL_TONE[t.channel]}>{t.channel}</Badge>
                      {t.unread ? <span className="size-2 rounded-full bg-brand" aria-label="Unread" /> : null}
                    </div>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2.5 text-[11px] text-dim">
          Showing {visible.length} of {counts[status]} · AI auto-resolved 89.7% this month
        </p>
      </section>

      {/* Thread */}
      <section aria-label="Conversation" className={cn("min-w-0 flex-1 flex-col", mobileThread ? "flex" : "hidden md:flex")}>
        <header className="flex items-center gap-3 border-b border-line px-4 py-3">
          <IconButton label="Back to list" onClick={() => setMobileThread(false)} className="md:hidden">
            <ArrowLeft className="size-4" />
          </IconButton>
          <Avatar name={selected.name} size={34} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-[13.5px] font-semibold">
              <span className="truncate">{selected.name}</span>
              {selected.priority === "High" ? <Badge tone="red" className="shrink-0">High priority</Badge> : null}
            </p>
            <p className="truncate text-[11.5px] text-muted">
              {selected.channel} · {selected.subject}
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <Button size="sm" onClick={() => update(selected.id, { status: "snoozed" })}>
              <Clock className="size-3.5" /> Snooze
            </Button>
            <Button size="sm" variant="primary" onClick={() => update(selected.id, { status: "closed" })}>
              <CircleCheck className="size-3.5" /> Resolve
            </Button>
          </div>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto bg-bg px-4 py-5 lg:px-8">
          <p className="text-center text-[11px] text-dim">Today</p>
          {selected.messages.map((m) => (
            <MessageBubble key={m.id} message={m} name={selected.name} />
          ))}
          {selected.order ? (
            <div className="max-w-sm rounded-xl border border-line bg-panel p-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-[13px] font-semibold">
                  <Package className="size-4 text-brand" /> Order {selected.order.id}
                </p>
                <Badge tone="green">Confirmed</Badge>
              </div>
              <dl className="mt-3 space-y-1.5 text-[12px]">
                {[
                  ["Status", selected.order.status],
                  ["Estimated delivery", selected.order.delivery],
                  ["Items", selected.order.items],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>

        <div className="border-t border-line bg-panel p-3">
          <div className="mb-2 flex gap-4 px-1 text-xs">
            {(["reply", "note"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn("pb-1 font-medium", mode === m ? "border-b-2 border-brand text-fg" : "text-muted hover:text-fg")}
              >
                {m === "reply" ? "Reply" : "Internal note"}
              </button>
            ))}
          </div>
          <div className={cn("rounded-lg border bg-panel-2 focus-within:border-brand/50", mode === "note" ? "border-warn/40" : "border-line")}>
            <textarea
              value={composer}
              onChange={(e) => setComposer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
              }}
              rows={3}
              placeholder={mode === "note" ? "Add a note only your team can see…" : `Reply to ${selected.name}…`}
              aria-label="Message"
              className="w-full resize-none bg-transparent px-3 py-2.5 text-[13px] outline-none placeholder:text-dim"
            />
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex">
                <IconButton label="Attach file"><Paperclip className="size-4" /></IconButton>
                <IconButton label="Emoji"><Smile className="size-4" /></IconButton>
                <IconButton label="Write with AI" onClick={() => setComposer(selected.draft)}>
                  <Wand2 className="size-4" />
                </IconButton>
              </div>
              <Button variant="primary" size="sm" onClick={send} disabled={!composer.trim()}>
                {mode === "note" ? "Add note" : "Send"} <Send className="size-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI assistant */}
      <aside aria-label="AI assistant" className="hidden w-80 shrink-0 flex-col overflow-y-auto border-l border-line bg-panel xl:flex">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3.5">
          <span className="grid size-7 place-items-center rounded-lg bg-brand/15 text-brand">
            <Sparkles className="size-4" />
          </span>
          <p className="text-[13.5px] font-semibold">AI Assistant</p>
        </div>

        <div className="space-y-5 p-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Summary</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-fg/85">{selected.summary}</p>
            {selected.order ? (
              <Button size="sm" className="mt-3">
                <Package className="size-3.5" /> View order
              </Button>
            ) : null}
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Suggested next steps</p>
            <ul className="mt-2 space-y-2">
              {selected.steps.map((step, i) => {
                const key = `${selected.id}-${i}`;
                const done = Boolean(doneSteps[key]);
                return (
                  <li key={key}>
                    <label className="flex cursor-pointer items-start gap-2.5 text-[12.5px]">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => setDoneSteps((s) => ({ ...s, [key]: !done }))}
                        className="mt-0.5 size-3.5 accent-[#22c55e]"
                      />
                      <span className={done ? "text-dim line-through" : "text-fg/85"}>{step}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-brand/25 bg-brand/[0.04] p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-2">
              <Bot className="size-3.5" /> Draft reply
            </p>
            <p className="mt-2 whitespace-pre-line text-[12px] leading-relaxed text-fg/85">{selected.draft}</p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="ghost">
                <RefreshCw className="size-3.5" /> Regenerate
              </Button>
              <Button
                size="sm"
                variant="primary"
                className="flex-1"
                onClick={() => {
                  setMode("reply");
                  setComposer(selected.draft);
                }}
              >
                Insert reply
              </Button>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-dim">Customer</p>
            <dl className="mt-2 space-y-1.5 text-[12px]">
              {[
                ["Lifetime value", "$1,284"],
                ["Orders", "7"],
                ["Sentiment", "Neutral → Positive"],
                ["Assigned to", CURRENT_USER.name],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Button size="sm" variant="ghost" className="w-full">
            <Download className="size-3.5" /> Export transcript
          </Button>
        </div>
      </aside>
    </div>
  );
}

function MessageBubble({ message, name }: { message: Message; name: string }) {
  if (message.from === "note") {
    return (
      <div className="mx-auto max-w-lg rounded-lg border border-warn/30 bg-warn/[0.06] px-3.5 py-2.5 text-[12.5px] text-fg/90">
        <p className="mb-1 text-[10.5px] font-semibold uppercase tracking-wide text-warn">Internal note · {message.time}</p>
        {message.text}
      </div>
    );
  }
  const outgoing = message.from !== "customer";
  return (
    <div className={cn("flex items-end gap-2.5", outgoing && "flex-row-reverse")}>
      {outgoing ? (
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
          {message.from === "ai" ? <Bot className="size-3.5" /> : <UserRound className="size-3.5" />}
        </span>
      ) : (
        <Avatar name={name} size={28} />
      )}
      <div className={cn("max-w-[75%] lg:max-w-md", outgoing && "text-right")}>
        <div
          className={cn(
            "inline-block rounded-2xl px-3.5 py-2.5 text-left text-[13px] leading-relaxed",
            outgoing ? "rounded-br-md bg-brand/15 text-fg" : "rounded-bl-md border border-line bg-panel text-fg/90",
          )}
        >
          {message.text}
        </div>
        <p className="mt-1 flex items-center gap-1 text-[10.5px] text-dim" style={{ justifyContent: outgoing ? "flex-end" : "flex-start" }}>
          {message.from === "ai" ? "NexaFlow AI · " : message.from === "agent" ? "You · " : ""}
          {message.time}
          {outgoing ? <CheckCheck className="size-3 text-brand" /> : null}
        </p>
      </div>
    </div>
  );
}
