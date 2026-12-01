"use client";

import { useState } from "react";
import { BookOpen, CloudUpload, FileSpreadsheet, FileText, Globe, Link2, Loader2, RefreshCw, Send, Sparkles } from "lucide-react";
import { Badge, Button, Card, PageHeader, SearchInput, type Tone } from "@/components/ui";
import { DOCUMENTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const STATUS_TONE: Record<string, Tone> = { Indexed: "green", Processing: "amber", Failed: "red" };

const ANSWERS: { match: RegExp; text: string; sources: string[] }[] = [
  {
    match: /return|refund/i,
    text: "Customers can return unopened items within 30 days of delivery for a full refund. Loyalty members get an extended 45-day window. Damaged items are replaced free of charge, and we email a prepaid return label.",
    sources: ["Return & Refund Policy 2025.pdf · p. 2", "Shipping & Delivery FAQ"],
  },
  {
    match: /ship|deliver|canada/i,
    text: "Domestic orders ship within 1–2 business days and arrive in 3–5 days. International shipping, including Canada, takes 5–8 business days, and duties are included at checkout.",
    sources: ["Shipping & Delivery FAQ"],
  },
  {
    match: /price|plan|cost/i,
    text: "NexaFlow has three plans: Starter ($99/month), Growth ($349/month, includes two voice agents and 2,000 minutes), and Enterprise (custom pricing with SSO and a dedicated success manager).",
    sources: ["Pricing & Plans"],
  },
];

const FALLBACK = {
  text: "I couldn't find a confident answer in the indexed documents. Try rephrasing, or add a document that covers this topic.",
  sources: [] as string[],
};

interface QA {
  q: string;
  a?: { text: string; sources: string[] };
}

export default function KnowledgeView() {
  const [query, setQuery] = useState("");
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState<QA[]>([
    { q: "What is our return policy for unopened items?", a: ANSWERS[0] },
  ]);
  const [thinking, setThinking] = useState(false);

  const docs = DOCUMENTS.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));

  const ask = (text = question) => {
    const q = text.trim();
    if (!q || thinking) return;
    setQuestion("");
    setThinking(true);
    setHistory((h) => [...h, { q }]);
    setTimeout(() => {
      const hit = ANSWERS.find((a) => a.match.test(q)) ?? FALLBACK;
      setHistory((h) => h.map((item, i) => (i === h.length - 1 ? { ...item, a: hit } : item)));
      setThinking(false);
    }, 1100);
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 p-4 lg:p-6">
      <PageHeader
        title="Knowledge Base"
        description="Documents your AI agents and assistant use to answer business-specific questions."
        actions={
          <>
            <Button>
              <RefreshCw className="size-4" /> Sync sources
            </Button>
            <Button variant="primary">
              <CloudUpload className="size-4" /> Add documents
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Documents", "248"],
          ["Indexed chunks", "12,430"],
          ["Answers this month", "8,914"],
          ["Answer accuracy", "96.8%"],
        ].map(([k, v]) => (
          <Card key={k} className="p-4">
            <p className="text-xs text-muted">{k}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{v}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_440px]">
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
            <h2 className="text-[13.5px] font-semibold">Sources</h2>
            <SearchInput value={query} onChange={setQuery} placeholder="Search documents…" className="w-full sm:w-64" />
          </div>

          <label className="m-4 flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-dashed border-line-2 bg-panel-2 py-6 text-center transition-colors hover:border-brand/50">
            <CloudUpload className="size-6 text-brand" />
            <span className="text-[13px] font-medium">Drop files here or click to upload</span>
            <span className="text-[11.5px] text-dim">PDF, DOCX, XLSX, TXT, or paste a URL · up to 50 MB</span>
            <input type="file" multiple className="sr-only" />
          </label>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[12.5px]">
              <thead className="border-y border-line text-[11.5px] text-muted">
                <tr>
                  {["Name", "Source", "Size", "Chunks", "Status", "Updated"].map((h) => (
                    <th key={h} className="px-4 py-3 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {docs.map((d) => {
                  const Icon = d.type === "Sheet" ? FileSpreadsheet : d.type === "URL" ? Globe : d.type === "Page" ? Link2 : FileText;
                  return (
                    <tr key={d.id} className="hover:bg-panel-2">
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2.5">
                          <Icon className="size-4 shrink-0 text-muted" />
                          <span className="font-medium">{d.name}</span>
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted">{d.source}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted">{d.size}</td>
                      <td className="px-4 py-3">{d.chunks || "—"}</td>
                      <td className="px-4 py-3">
                        <Badge tone={STATUS_TONE[d.status]}>
                          {d.status === "Processing" ? <Loader2 className="size-3 animate-spin" /> : null}
                          {d.status}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted">{d.updated}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="flex max-h-[720px] flex-col">
          <div className="flex items-center gap-2 border-b border-line p-4">
            <span className="grid size-7 place-items-center rounded-lg bg-brand/15 text-brand">
              <Sparkles className="size-4" />
            </span>
            <div>
              <p className="text-[13.5px] font-semibold">Ask the knowledge base</p>
              <p className="text-[11px] text-dim">Answers cite the documents they come from</p>
            </div>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-4" aria-live="polite">
            {history.map((item, i) => (
              <div key={i} className="space-y-2.5">
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand/15 px-3.5 py-2 text-[12.5px]">{item.q}</p>
                {item.a ? (
                  <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-panel-2 px-3.5 py-3">
                    <p className="text-[12.5px] leading-relaxed text-fg/90">{item.a.text}</p>
                    {item.a.sources.length ? (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.a.sources.map((s) => (
                          <Badge key={s} tone="green">
                            <BookOpen className="size-3" /> {s}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <p className="flex items-center gap-2 text-[12px] text-muted">
                    <Loader2 className="size-3.5 animate-spin" /> Searching 12,430 chunks…
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-line p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {["How long does shipping to Canada take?", "What plans do we offer?"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-line-2 px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-brand/40 hover:text-fg"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask();
              }}
              className="flex items-center gap-2 rounded-lg border border-line bg-panel-2 pl-3 pr-1.5 focus-within:border-brand/50"
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question…"
                aria-label="Ask a question"
                className="h-10 flex-1 bg-transparent text-[13px] outline-none placeholder:text-dim"
              />
              <button
                type="submit"
                aria-label="Ask"
                disabled={!question.trim() || thinking}
                className={cn("grid size-8 place-items-center rounded-md bg-brand text-[#04210f] transition-opacity", (!question.trim() || thinking) && "opacity-40")}
              >
                <Send className="size-4" />
              </button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
