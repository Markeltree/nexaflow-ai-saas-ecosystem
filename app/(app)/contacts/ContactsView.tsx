"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  Columns3,
  Ellipsis,
  Filter,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Upload,
  X,
} from "lucide-react";
import { Avatar, Badge, Button, Card, IconButton, PageHeader, ScoreRing, SearchInput, Tabs, type Tone } from "@/components/ui";
import { CONTACTS, type Contact, type Lifecycle } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

const STAGE_TONE: Record<Lifecycle, Tone> = {
  "Sales Qualified": "green",
  "Marketing Qualified": "blue",
  Nurturing: "amber",
  "New Lead": "gray",
  Customer: "violet",
};

type View = "all" | "mine" | "bookmarked";

export default function ContactsView() {
  const params = useSearchParams();
  const [contacts, setContacts] = useState(CONTACTS);
  const [view, setView] = useState<View>("all");
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<Lifecycle | "All">("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  useEffect(() => {
    const id = params.get("id");
    if (id) setSelectedId(id);
    // On wide screens the detail panel sits beside the table, so open the first contact.
    else if (window.matchMedia("(min-width: 1280px)").matches) setSelectedId(CONTACTS[0].id);
  }, [params]);

  const rows = useMemo(
    () =>
      contacts.filter((c) => {
        if (view === "mine" && !c.mine) return false;
        if (view === "bookmarked" && !c.bookmarked) return false;
        if (stage !== "All" && c.stage !== stage) return false;
        return `${c.name} ${c.company} ${c.email} ${c.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase());
      }),
    [contacts, view, stage, query],
  );

  const selected = contacts.find((c) => c.id === selectedId) ?? null;
  const toggleBookmark = (id: string) =>
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, bookmarked: !c.bookmarked } : c)));
  const allChecked = rows.length > 0 && rows.every((r) => checked.has(r.id));

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      <div className="min-w-0 flex-1 space-y-4 p-4 lg:p-6">
        <PageHeader
          title="Contacts & Deals"
          description="Manage your leads, track engagement, and close more deals."
          actions={
            <>
              <Button>
                <Upload className="size-4" /> Import
              </Button>
              <Button variant="primary">
                <Plus className="size-4" /> Add contact
              </Button>
            </>
          }
        />

        <Tabs
          value={view}
          onChange={setView}
          options={[
            { value: "all", label: "All Contacts" },
            { value: "mine", label: "My Contacts" },
            { value: "bookmarked", label: "Bookmarked" },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2">
          <SearchInput value={query} onChange={setQuery} placeholder="Search name, company, tag…" className="w-full sm:w-72" />
          <label className="flex h-9 items-center gap-2 rounded-lg border border-line bg-panel-2 px-3 text-[13px] text-muted">
            <Filter className="size-4" />
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value as Lifecycle | "All")}
              aria-label="Lifecycle stage"
              className="bg-transparent text-fg outline-none"
            >
              {["All", "Sales Qualified", "Marketing Qualified", "Nurturing", "New Lead", "Customer"].map((s) => (
                <option key={s} value={s} className="bg-panel">
                  {s === "All" ? "All stages" : s}
                </option>
              ))}
            </select>
          </label>
          <span className="text-[12.5px] text-muted">{rows.length.toLocaleString()} contacts</span>
          <div className="ml-auto flex items-center gap-2">
            {checked.size > 0 ? (
              <>
                <span className="text-xs text-muted">{checked.size} selected</span>
                <Button size="sm">Add to campaign</Button>
                <Button size="sm">Assign owner</Button>
              </>
            ) : null}
            <Button size="sm">
              <Columns3 className="size-3.5" /> Columns
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-[12.5px]">
              <thead className="border-b border-line text-[11.5px] text-muted">
                <tr>
                  <th className="w-10 py-3 pl-4">
                    <input
                      type="checkbox"
                      aria-label="Select all"
                      checked={allChecked}
                      onChange={() => setChecked(allChecked ? new Set() : new Set(rows.map((r) => r.id)))}
                      className="accent-[#22c55e]"
                    />
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 font-medium">Contact</th>
                  <th className="whitespace-nowrap px-3 py-3 font-medium">Company</th>
                  <th className="whitespace-nowrap px-3 py-3 font-medium">Lead score</th>
                  <th className="whitespace-nowrap px-3 py-3 font-medium">Lifecycle stage</th>
                  <th className="whitespace-nowrap px-3 py-3 font-medium">Tags</th>
                  <th className="whitespace-nowrap px-3 py-3 font-medium">Recent engagement</th>
                  <th className="whitespace-nowrap px-3 py-3 pr-4 font-medium">Last contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={cn("cursor-pointer transition-colors", c.id === selectedId ? "bg-raised" : "hover:bg-panel-2")}
                  >
                    <td className="py-3 pl-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select ${c.name}`}
                        checked={checked.has(c.id)}
                        onChange={() =>
                          setChecked((prev) => {
                            const next = new Set(prev);
                            if (next.has(c.id)) next.delete(c.id);
                            else next.add(c.id);
                            return next;
                          })
                        }
                        className="accent-[#22c55e]"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={c.name} size={30} />
                        <div>
                          <p className="font-medium text-fg">{c.name}</p>
                          <p className="text-[11px] text-dim">{c.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-fg/85">{c.company}</td>
                    <td className="px-3 py-3">
                      <ScoreRing score={c.score} />
                    </td>
                    <td className="px-3 py-3">
                      <Badge tone={STAGE_TONE[c.stage]}>{c.stage}</Badge>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex gap-1">
                        {c.tags.map((t) => (
                          <Badge key={t}>{t}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <p className="text-fg/85">{c.engagement}</p>
                      <p className="text-[11px] text-dim">{c.engagementAt}</p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 pr-4 text-muted">{c.lastContact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 ? <p className="p-10 text-center text-[13px] text-muted">No contacts match these filters.</p> : null}
          </div>
        </Card>
      </div>

      {selected ? (
        <ContactPanel
          contact={selected}
          onClose={() => setSelectedId(null)}
          onBookmark={() => toggleBookmark(selected.id)}
        />
      ) : null}
    </div>
  );
}

function ContactPanel({ contact, onClose, onBookmark }: { contact: Contact; onClose: () => void; onBookmark: () => void }) {
  return (
    <aside
      aria-label={`${contact.name} details`}
      className="fixed inset-y-0 right-0 z-40 w-full max-w-sm overflow-y-auto border-l border-line bg-panel shadow-2xl xl:sticky xl:top-14 xl:h-[calc(100vh-56px)] xl:shadow-none"
    >
      <div className="flex items-start gap-3 border-b border-line p-5">
        <Avatar name={contact.name} size={48} />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold">{contact.name}</p>
          <p className="text-[12px] text-muted">
            {contact.title} at {contact.company}
          </p>
          <div className="mt-2 flex gap-1">
            <IconButton label={contact.bookmarked ? "Remove bookmark" : "Bookmark"} onClick={onBookmark} className="size-7">
              <Bookmark className={cn("size-3.5", contact.bookmarked && "fill-brand text-brand")} />
            </IconButton>
          </div>
        </div>
        <div className="text-center">
          <ScoreRing score={contact.score} size={54} stroke={4} />
          <p className="mt-1 text-[10.5px] text-muted">Lead score</p>
        </div>
        <IconButton label="Close" onClick={onClose} className="-mr-2 -mt-2 xl:hidden">
          <X className="size-4" />
        </IconButton>
      </div>

      <div className="grid grid-cols-4 border-b border-line">
        {[
          { label: "Email", icon: Mail },
          { label: "Call", icon: Phone },
          { label: "Message", icon: MessageCircle },
          { label: "More", icon: Ellipsis },
        ].map(({ label, icon: Icon }) => (
          <button key={label} type="button" className="flex flex-col items-center gap-1 py-3 text-[11px] text-muted transition-colors hover:bg-panel-2 hover:text-fg">
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      <section className="border-b border-line p-5">
        <h3 className="text-[12.5px] font-semibold">About</h3>
        <dl className="mt-3 space-y-2.5 text-[12.5px]">
          {[
            ["Email", contact.email],
            ["Phone", contact.phone],
            ["Location", contact.location],
            ["Time zone", contact.timezone],
            ["Owner", contact.owner],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[90px_1fr] gap-2">
              <dt className="text-muted">{k}</dt>
              <dd className="break-words">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-b border-line p-5">
        <h3 className="text-[12.5px] font-semibold">Deal context</h3>
        {contact.deal ? (
          <>
            <dl className="mt-3 space-y-2.5 text-[12.5px]">
              <div className="grid grid-cols-[90px_1fr] gap-2">
                <dt className="text-muted">Open deal</dt>
                <dd>{contact.deal.name}</dd>
              </div>
              <div className="grid grid-cols-[90px_1fr] gap-2">
                <dt className="text-muted">Deal value</dt>
                <dd className="font-medium">{formatCurrency(contact.deal.value)}</dd>
              </div>
              <div className="grid grid-cols-[90px_1fr] items-center gap-2">
                <dt className="text-muted">Stage</dt>
                <dd>
                  <Badge tone="green">{contact.deal.stage}</Badge>
                </dd>
              </div>
            </dl>
            <Button className="mt-4 w-full">View deal</Button>
          </>
        ) : (
          <div className="mt-3 rounded-lg border border-dashed border-line-2 p-4 text-center">
            <p className="text-[12px] text-muted">No open deal yet.</p>
            <Button size="sm" variant="primary" className="mt-2">
              <Plus className="size-3.5" /> Create deal
            </Button>
          </div>
        )}
      </section>

      <section className="p-5">
        <h3 className="text-[12.5px] font-semibold">Recent activity</h3>
        <ol className="mt-3 space-y-3 border-l border-line-2 pl-4">
          {contact.activity.map((a) => (
            <li key={a.label} className="relative text-[12.5px]">
              <span className="absolute -left-[21px] top-1 size-2.5 rounded-full border-2 border-panel bg-brand" />
              <p>{a.label}</p>
              <p className="text-[11px] text-dim">{a.time}</p>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}
