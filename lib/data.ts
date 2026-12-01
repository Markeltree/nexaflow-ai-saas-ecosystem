/* Mock data for the NexaFlow UI. Everything here is sample content; no backend. */

export type Channel = "Live Chat" | "Email" | "WhatsApp" | "Instagram" | "Voice" | "SMS";

export const CHANNEL_TONE: Record<Channel, "green" | "blue" | "violet" | "amber" | "gray"> = {
  "Live Chat": "green",
  Email: "blue",
  WhatsApp: "green",
  Instagram: "violet",
  Voice: "amber",
  SMS: "gray",
};

/* ---------- Notifications ---------- */

export const NOTIFICATIONS = [
  { id: "n1", title: "Workflow “Lead Qualification” ran 312 times today", detail: "Success rate 99.4%, 2 runs need review", time: "4 min ago" },
  { id: "n2", title: "Alex Johnson reached a lead score of 92", detail: "Routed to Sophia Taylor for a demo", time: "18 min ago" },
  { id: "n3", title: "Voice agent Ava booked 9 appointments", detail: "All synced to Google Calendar", time: "1 h ago" },
  { id: "n4", title: "Knowledge base sync finished", detail: "14 new documents indexed from Google Drive", time: "3 h ago" },
];

/* ---------- Contacts ---------- */

export type Lifecycle = "Sales Qualified" | "Marketing Qualified" | "Nurturing" | "New Lead" | "Customer";

export interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  score: number;
  stage: Lifecycle;
  tags: string[];
  engagement: string;
  engagementAt: string;
  lastContact: string;
  email: string;
  phone: string;
  location: string;
  timezone: string;
  owner: string;
  mine: boolean;
  bookmarked: boolean;
  deal?: { name: string; value: number; stage: string };
  activity: { label: string; time: string }[];
}

export const CONTACTS: Contact[] = [
  {
    id: "c1", name: "Alex Johnson", title: "CTO", company: "TechNova Inc.", score: 92, stage: "Sales Qualified",
    tags: ["Enterprise", "High intent"], engagement: "Visited pricing page", engagementAt: "2m ago", lastContact: "Today",
    email: "alex.johnson@technova.com", phone: "+1 (415) 555-0198", location: "San Francisco, CA", timezone: "PST (UTC-8)",
    owner: "Sophia Taylor", mine: true, bookmarked: true,
    deal: { name: "NexaFlow Enterprise", value: 125000, stage: "Proposal" },
    activity: [
      { label: "Visited pricing page", time: "2m ago" },
      { label: "Opened case study", time: "1d ago" },
      { label: "Booked a demo with Ava (voice agent)", time: "3d ago" },
    ],
  },
  {
    id: "c2", name: "Maria Garcia", title: "Head of Ops", company: "GreenLeaf Corp.", score: 88, stage: "Marketing Qualified",
    tags: ["Mid-market", "Cloud"], engagement: "Opened case study", engagementAt: "15m ago", lastContact: "Today",
    email: "maria@greenleaf.co", phone: "+1 (212) 555-0144", location: "New York, NY", timezone: "EST (UTC-5)",
    owner: "Daniel Reyes", mine: false, bookmarked: true,
    deal: { name: "Ops Automation Suite", value: 48000, stage: "Qualified" },
    activity: [
      { label: "Opened case study", time: "15m ago" },
      { label: "Replied to nurture email", time: "2d ago" },
    ],
  },
  {
    id: "c3", name: "David Kim", title: "VP Engineering", company: "DataSmith.io", score: 76, stage: "Sales Qualified",
    tags: ["SaaS", "Integrations"], engagement: "Replied to email", engagementAt: "1h ago", lastContact: "1h ago",
    email: "david@datasmith.io", phone: "+1 (646) 555-0120", location: "Austin, TX", timezone: "CST (UTC-6)",
    owner: "Sophia Taylor", mine: true, bookmarked: false,
    deal: { name: "API & Integrations Add-on", value: 36000, stage: "Negotiation" },
    activity: [
      { label: "Replied to email", time: "1h ago" },
      { label: "Viewed integrations page", time: "1d ago" },
    ],
  },
  {
    id: "c4", name: "Priya Patel", title: "IT Director", company: "FinSecure Ltd.", score: 71, stage: "Marketing Qualified",
    tags: ["Finance", "Compliance"], engagement: "Downloaded guide", engagementAt: "2h ago", lastContact: "2h ago",
    email: "priya.patel@finsecure.com", phone: "+44 20 7946 0321", location: "London, UK", timezone: "GMT (UTC+0)",
    owner: "Daniel Reyes", mine: false, bookmarked: false,
    activity: [{ label: "Downloaded security guide", time: "2h ago" }],
  },
  {
    id: "c5", name: "James Lee", title: "COO", company: "RetailFlow", score: 64, stage: "Nurturing",
    tags: ["Retail", "Automation"], engagement: "Opened email", engagementAt: "3h ago", lastContact: "3h ago",
    email: "james@retailflow.com", phone: "+1 (312) 555-0177", location: "Chicago, IL", timezone: "CST (UTC-6)",
    owner: "Sophia Taylor", mine: true, bookmarked: false,
    activity: [{ label: "Opened “Automate returns” email", time: "3h ago" }],
  },
  {
    id: "c6", name: "Sophie Martin", title: "Marketing Lead", company: "Skyline Digital", score: 58, stage: "Nurturing",
    tags: ["Marketing", "SMB"], engagement: "Visited integrations", engagementAt: "5h ago", lastContact: "5h ago",
    email: "sophie@skylinedigital.co", phone: "+33 1 70 36 22 10", location: "Paris, FR", timezone: "CET (UTC+1)",
    owner: "Priya Nair", mine: false, bookmarked: false,
    activity: [{ label: "Visited integrations page", time: "5h ago" }],
  },
  {
    id: "c7", name: "Daniel Brown", title: "Founder", company: "BuildBetter", score: 46, stage: "New Lead",
    tags: ["Startup", "Early stage"], engagement: "Signed up via form", engagementAt: "1d ago", lastContact: "1d ago",
    email: "dan@buildbetter.dev", phone: "+1 (503) 555-0163", location: "Portland, OR", timezone: "PST (UTC-8)",
    owner: "Unassigned", mine: false, bookmarked: false,
    activity: [{ label: "Signed up via website form", time: "1d ago" }],
  },
  {
    id: "c8", name: "Emily Zhang", title: "Product Manager", company: "HealthPlus", score: 41, stage: "Nurturing",
    tags: ["Health", "Mid-market"], engagement: "Opened email", engagementAt: "1d ago", lastContact: "1d ago",
    email: "emily.zhang@healthplus.org", phone: "+1 (617) 555-0109", location: "Boston, MA", timezone: "EST (UTC-5)",
    owner: "Priya Nair", mine: false, bookmarked: true,
    activity: [{ label: "Opened onboarding email", time: "1d ago" }],
  },
  {
    id: "c9", name: "Omar Haddad", title: "Customer Success Lead", company: "Northwind Logistics", score: 83, stage: "Customer",
    tags: ["Logistics", "Expansion"], engagement: "Used voice agents", engagementAt: "20m ago", lastContact: "Today",
    email: "omar@northwind.io", phone: "+971 4 555 0192", location: "Dubai, AE", timezone: "GST (UTC+4)",
    owner: "Sophia Taylor", mine: true, bookmarked: false,
    deal: { name: "Voice Agents Expansion", value: 62000, stage: "Won" },
    activity: [{ label: "Added 3 voice agent seats", time: "20m ago" }],
  },
  {
    id: "c10", name: "Lucas Meyer", title: "Head of Sales", company: "Brightpath", score: 33, stage: "New Lead",
    tags: ["Education"], engagement: "Clicked ad", engagementAt: "2d ago", lastContact: "2d ago",
    email: "lucas@brightpath.edu", phone: "+49 30 555 0113", location: "Berlin, DE", timezone: "CET (UTC+1)",
    owner: "Unassigned", mine: false, bookmarked: false,
    activity: [{ label: "Clicked LinkedIn ad", time: "2d ago" }],
  },
];

/* ---------- Conversations ---------- */

export interface Message {
  id: string;
  from: "customer" | "ai" | "agent" | "note";
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  subject: string;
  preview: string;
  channel: Channel;
  time: string;
  unread: boolean;
  status: "open" | "snoozed" | "closed";
  priority?: "High" | "Normal";
  order?: { id: string; status: string; delivery: string; items: string };
  summary: string;
  steps: string[];
  draft: string;
  messages: Message[];
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: "t1", name: "Sophia Taylor", subject: "Where is my order?", preview: "I placed an order yesterday but haven't received…",
    channel: "Live Chat", time: "2m", unread: true, status: "open", priority: "High",
    order: { id: "#12548", status: "Processing", delivery: "May 20 – May 22, 2025", items: "1× Wireless Headphones" },
    summary: "Sophia placed order #12548 on May 11 for wireless headphones. The order is processing and has not shipped yet. She has not received a shipping confirmation.",
    steps: ["Confirm order status and ETA", "Offer proactive shipping updates", "Provide tracking link once shipped"],
    draft: "Hi Sophia,\n\nThanks for confirming! Your order #12548 is currently being processed and is expected to be delivered between May 20 and May 22.\n\nAs soon as it ships, you'll receive a tracking link by email. Let me know if you have any other questions!\n\nBest,\nNexaFlow Support",
    messages: [
      { id: "m1", from: "customer", text: "Hi, I placed an order yesterday but I haven't received any shipping confirmation yet. Can you please check the status?", time: "10:23 AM" },
      { id: "m2", from: "ai", text: "Hi Sophia, thanks for reaching out! I'd be happy to help you with that. Can you confirm your order number please?", time: "10:24 AM" },
      { id: "m3", from: "customer", text: "Sure, it's #12548.", time: "10:24 AM" },
      { id: "m4", from: "ai", text: "Thanks! Let me check that for you.", time: "10:25 AM" },
    ],
  },
  {
    id: "t2", name: "Ethan Miller", subject: "Return policy question", preview: "Can I return an item after 30 days if it's unopened?",
    channel: "Email", time: "15m", unread: true, status: "open",
    summary: "Ethan wants to return an unopened item bought 34 days ago. Policy allows 30 days; loyalty members get 45.",
    steps: ["Check loyalty membership", "Explain extended 45-day window", "Send prepaid return label"],
    draft: "Hi Ethan,\n\nGood news: as a loyalty member you have a 45-day return window, so your unopened item is still eligible. I've attached a prepaid return label.\n\nBest,\nNexaFlow Support",
    messages: [
      { id: "m1", from: "customer", text: "Hello, can I return an item after 30 days if it's still unopened? Order #12191.", time: "9:58 AM" },
    ],
  },
  {
    id: "t3", name: "Liam Garcia", subject: "International shipping", preview: "Do you ship to Canada and how long does it take?",
    channel: "WhatsApp", time: "32m", unread: false, status: "open",
    summary: "Liam asks about shipping to Toronto. Standard international shipping is 5–8 business days.",
    steps: ["Share shipping times and costs", "Mention duties are included"],
    draft: "Hi Liam! Yes, we ship to Canada. Standard delivery to Toronto takes 5–8 business days, and duties are included at checkout.",
    messages: [
      { id: "m1", from: "customer", text: "Hey, do you ship to Canada? How long does it usually take to Toronto?", time: "9:41 AM" },
      { id: "m2", from: "ai", text: "Hi Liam! We do ship to Canada. Let me pull up delivery times for Toronto.", time: "9:41 AM" },
    ],
  },
  {
    id: "t4", name: "Ava Johnson", subject: "Promo code not working", preview: "The code SPRING20 says it's expired.",
    channel: "Instagram", time: "1h", unread: false, status: "open",
    summary: "SPRING20 expired on May 10. Ava's cart is $142; a one-time 15% courtesy code is within policy.",
    steps: ["Apologise for the confusion", "Issue one-time 15% code"],
    draft: "Hi Ava, sorry about that! SPRING20 ended on May 10, but here's a one-time code for 15% off: WELCOME15.",
    messages: [{ id: "m1", from: "customer", text: "The code SPRING20 says it's expired?? I saw it on your story today.", time: "9:02 AM" }],
  },
  {
    id: "t5", name: "Noah Brown", subject: "Item arrived damaged", preview: "My order arrived with a cracked case.",
    channel: "Email", time: "2h", unread: false, status: "open", priority: "High",
    summary: "Noah received a damaged speaker (order #11870). Photos attached. Eligible for immediate replacement.",
    steps: ["Approve replacement", "Create return label", "Tag as carrier damage"],
    draft: "Hi Noah, I'm really sorry your speaker arrived damaged. I've approved a free replacement that ships today.",
    messages: [{ id: "m1", from: "customer", text: "My order arrived with a cracked case. Photos attached. What can you do?", time: "8:15 AM" }],
  },
  {
    id: "t6", name: "Mia Davis", subject: "Change delivery address", preview: "I moved last week, can I update the address?",
    channel: "Live Chat", time: "3h", unread: false, status: "snoozed",
    summary: "Mia wants to change the delivery address on order #12503 before dispatch.",
    steps: ["Verify identity", "Update shipping address"],
    draft: "Hi Mia, I've updated the address on order #12503. You'll get a confirmation email shortly.",
    messages: [{ id: "m1", from: "customer", text: "I moved last week, can I update the delivery address on my order?", time: "7:40 AM" }],
  },
  {
    id: "t7", name: "James Wilson", subject: "Bulk order inquiry", preview: "We need 250 units for our team.",
    channel: "Voice", time: "5h", unread: false, status: "closed",
    summary: "Voice agent Ava qualified a 250-unit bulk order and booked a call with sales.",
    steps: ["Send volume pricing sheet"],
    draft: "Hi James, thanks for the call. Attached is our volume pricing for 250+ units.",
    messages: [
      { id: "m1", from: "ai", text: "Call transcript: James Wilson asked about pricing for 250 units. Booked a meeting with Sophia Taylor for Thursday 2 PM.", time: "5:10 AM" },
    ],
  },
];

/* ---------- Deals ---------- */

export const DEAL_STAGES = ["New Lead", "Qualified", "Proposal", "Negotiation", "Won"] as const;
export type DealStage = (typeof DEAL_STAGES)[number];

export interface Deal {
  id: string;
  name: string;
  company: string;
  value: number;
  owner: string;
  stage: DealStage;
  probability: number;
  age: string;
  source: string;
}

export const DEALS: Deal[] = [
  { id: "d1", name: "Starter Plan", company: "BuildBetter", value: 6000, owner: "Priya Nair", stage: "New Lead", probability: 10, age: "1d", source: "Web form" },
  { id: "d2", name: "Sales Automation", company: "Brightpath", value: 18000, owner: "Daniel Reyes", stage: "New Lead", probability: 15, age: "2d", source: "LinkedIn ad" },
  { id: "d3", name: "Support AI Pilot", company: "HealthPlus", value: 22000, owner: "Priya Nair", stage: "New Lead", probability: 20, age: "4d", source: "Voice agent" },
  { id: "d4", name: "Ops Automation Suite", company: "GreenLeaf Corp.", value: 48000, owner: "Daniel Reyes", stage: "Qualified", probability: 40, age: "6d", source: "Webinar" },
  { id: "d5", name: "Lead Routing", company: "RetailFlow", value: 14500, owner: "Sophia Taylor", stage: "Qualified", probability: 35, age: "8d", source: "Referral" },
  { id: "d6", name: "NexaFlow Enterprise", company: "TechNova Inc.", value: 125000, owner: "Sophia Taylor", stage: "Proposal", probability: 60, age: "12d", source: "Voice agent" },
  { id: "d7", name: "Knowledge Assistant", company: "FinSecure Ltd.", value: 39000, owner: "Daniel Reyes", stage: "Proposal", probability: 55, age: "9d", source: "Outbound" },
  { id: "d8", name: "API & Integrations Add-on", company: "DataSmith.io", value: 36000, owner: "Sophia Taylor", stage: "Negotiation", probability: 75, age: "15d", source: "Inbound" },
  { id: "d9", name: "Voice Agents Expansion", company: "Northwind Logistics", value: 62000, owner: "Sophia Taylor", stage: "Won", probability: 100, age: "21d", source: "Upsell" },
  { id: "d10", name: "Growth Plan", company: "Skyline Digital", value: 12000, owner: "Priya Nair", stage: "Won", probability: 100, age: "18d", source: "Web form" },
];

/* ---------- Workflows ---------- */

export interface WorkflowSummary {
  id: string;
  name: string;
  description: string;
  trigger: string;
  active: boolean;
  runs: number;
  success: number;
  lastRun: string;
  steps: number;
}

export const WORKFLOWS: WorkflowSummary[] = [
  { id: "lead-qualification", name: "Lead Qualification", description: "Automatically qualify new leads, score intent, and route follow-ups.", trigger: "New lead captured", active: true, runs: 3482, success: 99.4, lastRun: "2 min ago", steps: 11 },
  { id: "support-triage", name: "Support Ticket Triage", description: "Classify incoming tickets, answer FAQs and escalate the rest.", trigger: "New conversation", active: true, runs: 12840, success: 98.1, lastRun: "Just now", steps: 8 },
  { id: "appointment-booking", name: "Appointment Booking", description: "Voice agent books meetings into the owner's Google Calendar.", trigger: "Voice call intent", active: true, runs: 926, success: 97.6, lastRun: "14 min ago", steps: 6 },
  { id: "customer-onboarding", name: "Customer Onboarding", description: "Welcome sequence, account setup tasks and kickoff scheduling.", trigger: "Deal won", active: true, runs: 214, success: 100, lastRun: "3 h ago", steps: 9 },
  { id: "invoice-sync", name: "Invoice Sync", description: "Sync paid invoices from Stripe to the CRM and notify finance.", trigger: "Stripe invoice paid", active: false, runs: 1572, success: 99.9, lastRun: "2 d ago", steps: 4 },
  { id: "document-processing", name: "Document Processing", description: "Extract fields from uploaded contracts and file them.", trigger: "File uploaded", active: true, runs: 388, success: 95.2, lastRun: "1 h ago", steps: 7 },
];

export const EXECUTIONS = [
  { id: "ex_9f21", lead: "Alex Johnson", result: "Qualified", score: 92, duration: "1.8s", time: "10:42 AM", status: "success" },
  { id: "ex_9f20", lead: "Lucas Meyer", result: "Nurture", score: 33, duration: "2.1s", time: "10:37 AM", status: "success" },
  { id: "ex_9f1f", lead: "Maria Garcia", result: "Qualified", score: 88, duration: "1.6s", time: "10:21 AM", status: "success" },
  { id: "ex_9f1e", lead: "unknown@temp-mail.io", result: "Failed: invalid email", score: 0, duration: "0.4s", time: "10:09 AM", status: "failed" },
  { id: "ex_9f1d", lead: "Daniel Brown", result: "Nurture", score: 46, duration: "2.4s", time: "9:55 AM", status: "success" },
  { id: "ex_9f1c", lead: "David Kim", result: "Qualified", score: 76, duration: "1.9s", time: "9:31 AM", status: "success" },
] as const;

/* ---------- Campaigns ---------- */

export const CAMPAIGNS = [
  { id: "cp1", name: "Spring Product Launch", channel: "Email" as Channel, status: "Active", audience: 18420, sent: 18210, open: 46.2, reply: 6.8, conversions: 412, progress: 100 },
  { id: "cp2", name: "High-intent Follow-up", channel: "Email" as Channel, status: "Active", audience: 1240, sent: 860, open: 61.5, reply: 14.2, conversions: 96, progress: 69 },
  { id: "cp3", name: "Cart Recovery", channel: "WhatsApp" as Channel, status: "Active", audience: 3510, sent: 3510, open: 88.4, reply: 21.7, conversions: 534, progress: 100 },
  { id: "cp4", name: "Webinar Reminder", channel: "SMS" as Channel, status: "Scheduled", audience: 2200, sent: 0, open: 0, reply: 0, conversions: 0, progress: 0 },
  { id: "cp5", name: "Outbound Qualification Calls", channel: "Voice" as Channel, status: "Active", audience: 640, sent: 418, open: 72.0, reply: 38.5, conversions: 61, progress: 65 },
  { id: "cp6", name: "Q1 Re-engagement", channel: "Email" as Channel, status: "Completed", audience: 9800, sent: 9800, open: 34.9, reply: 3.1, conversions: 188, progress: 100 },
  { id: "cp7", name: "New Feature Teaser", channel: "Instagram" as Channel, status: "Draft", audience: 0, sent: 0, open: 0, reply: 0, conversions: 0, progress: 0 },
];

/* ---------- Voice agents ---------- */

export const VOICE_AGENTS = [
  { id: "va1", name: "Ava", role: "Inbound Sales", voice: "Warm · Female · US", languages: ["English", "Spanish"], active: true, callsToday: 148, avgDuration: "3m 12s", resolution: 91, booked: 23 },
  { id: "va2", name: "Leo", role: "Customer Support", voice: "Calm · Male · UK", languages: ["English", "French", "German"], active: true, callsToday: 312, avgDuration: "2m 41s", resolution: 87, booked: 0 },
  { id: "va3", name: "Mia", role: "Virtual Receptionist", voice: "Friendly · Female · US", languages: ["English"], active: true, callsToday: 96, avgDuration: "1m 28s", resolution: 95, booked: 31 },
  { id: "va4", name: "Omar", role: "Outbound Qualifier", voice: "Confident · Male · US", languages: ["English", "Arabic", "Urdu"], active: false, callsToday: 0, avgDuration: "4m 05s", resolution: 78, booked: 0 },
];

export const LIVE_TRANSCRIPT = [
  { from: "agent", text: "Hi, this is Ava from NexaFlow. Thanks for calling! How can I help you today?" },
  { from: "caller", text: "Hi, I saw your pricing page and wanted to know if the Growth plan includes voice agents." },
  { from: "agent", text: "Great question. The Growth plan includes two voice agents and 2,000 minutes per month. How many calls does your team handle weekly?" },
  { from: "caller", text: "Around 600, mostly appointment requests." },
  { from: "agent", text: "That fits well. I can book a 20-minute demo with a specialist. Does Thursday at 2 PM work for you?" },
] as const;

export const RECENT_CALLS = [
  { id: "call1", caller: "James Wilson", agent: "Ava", direction: "Inbound", duration: "4m 18s", outcome: "Meeting booked", sentiment: "Positive", time: "10:31 AM" },
  { id: "call2", caller: "+1 (646) 555-0187", agent: "Leo", direction: "Inbound", duration: "2m 02s", outcome: "Resolved", sentiment: "Neutral", time: "10:22 AM" },
  { id: "call3", caller: "Priya Patel", agent: "Omar", direction: "Outbound", duration: "5m 46s", outcome: "Qualified", sentiment: "Positive", time: "9:58 AM" },
  { id: "call4", caller: "+44 20 7946 0958", agent: "Leo", direction: "Inbound", duration: "6m 11s", outcome: "Escalated to human", sentiment: "Negative", time: "9:40 AM" },
  { id: "call5", caller: "Emily Zhang", agent: "Mia", direction: "Inbound", duration: "1m 12s", outcome: "Meeting booked", sentiment: "Positive", time: "9:12 AM" },
  { id: "call6", caller: "+1 (312) 555-0101", agent: "Mia", direction: "Inbound", duration: "0m 48s", outcome: "Voicemail", sentiment: "Neutral", time: "8:57 AM" },
];

/* ---------- Integrations ---------- */

export const INTEGRATIONS = [
  { id: "openai", name: "OpenAI", category: "AI", description: "GPT models for conversations, scoring and summaries.", connected: true, mono: "AI", color: "#10a37f" },
  { id: "twilio", name: "Twilio", category: "Communication", description: "Phone numbers, voice calls and SMS for agents.", connected: true, mono: "Tw", color: "#f22f46" },
  { id: "gcal", name: "Google Calendar", category: "Productivity", description: "Book meetings straight into owners' calendars.", connected: true, mono: "GC", color: "#4285f4" },
  { id: "zapier", name: "Zapier", category: "Automation", description: "Trigger 6,000+ apps from NexaFlow workflows.", connected: true, mono: "Za", color: "#ff4a00" },
  { id: "make", name: "Make", category: "Automation", description: "Run Make scenarios as workflow steps.", connected: false, mono: "Mk", color: "#6d00cc" },
  { id: "n8n", name: "n8n", category: "Automation", description: "Connect self-hosted n8n flows via webhooks.", connected: true, mono: "n8", color: "#ea4b71" },
  { id: "slack", name: "Slack", category: "Communication", description: "Team alerts for hot leads and escalations.", connected: true, mono: "Sl", color: "#4a154b" },
  { id: "hubspot", name: "HubSpot", category: "CRM", description: "Two-way sync of contacts, deals and activity.", connected: false, mono: "Hs", color: "#ff7a59" },
  { id: "salesforce", name: "Salesforce", category: "CRM", description: "Sync leads and opportunities with Salesforce.", connected: false, mono: "Sf", color: "#00a1e0" },
  { id: "gmail", name: "Gmail", category: "Communication", description: "Send and track emails from shared inboxes.", connected: true, mono: "Gm", color: "#ea4335" },
  { id: "whatsapp", name: "WhatsApp Business", category: "Communication", description: "Answer and send campaigns on WhatsApp.", connected: true, mono: "Wa", color: "#25d366" },
  { id: "stripe", name: "Stripe", category: "Payments", description: "Invoices, payments and subscription events.", connected: false, mono: "St", color: "#635bff" },
  { id: "shopify", name: "Shopify", category: "E-commerce", description: "Order lookups and cart recovery for stores.", connected: true, mono: "Sh", color: "#95bf47" },
  { id: "pinecone", name: "Pinecone", category: "AI", description: "Vector storage for the knowledge base (RAG).", connected: true, mono: "Pc", color: "#1c17ff" },
  { id: "gdrive", name: "Google Drive", category: "Productivity", description: "Import documents into the knowledge base.", connected: true, mono: "GD", color: "#0f9d58" },
];

/* ---------- Knowledge base ---------- */

export const DOCUMENTS = [
  { id: "doc1", name: "Return & Refund Policy 2025.pdf", source: "Upload", type: "PDF", size: "1.2 MB", chunks: 84, status: "Indexed", updated: "2 h ago" },
  { id: "doc2", name: "Shipping & Delivery FAQ", source: "Notion", type: "Page", size: "48 KB", chunks: 36, status: "Indexed", updated: "Yesterday" },
  { id: "doc3", name: "Pricing & Plans", source: "Website", type: "URL", size: "22 KB", chunks: 18, status: "Indexed", updated: "3 d ago" },
  { id: "doc4", name: "Product Catalogue Q2.xlsx", source: "Google Drive", type: "Sheet", size: "3.4 MB", chunks: 412, status: "Indexed", updated: "4 d ago" },
  { id: "doc5", name: "Security & Compliance Overview.pdf", source: "Upload", type: "PDF", size: "860 KB", chunks: 61, status: "Processing", updated: "Just now" },
  { id: "doc6", name: "Onboarding Playbook", source: "Google Drive", type: "Doc", size: "310 KB", chunks: 97, status: "Indexed", updated: "1 w ago" },
  { id: "doc7", name: "Warranty Terms (old).pdf", source: "Upload", type: "PDF", size: "540 KB", chunks: 0, status: "Failed", updated: "1 w ago" },
];

/* ---------- Team ---------- */

export const TEAM = [
  { name: "Olivia Bennett", email: "olivia@nexaflow.app", role: "Admin", status: "Active", lastActive: "Now" },
  { name: "Sophia Taylor", email: "sophia@apexsolutions.com", role: "Manager", status: "Active", lastActive: "2 min ago" },
  { name: "Daniel Reyes", email: "daniel@apexsolutions.com", role: "Sales", status: "Active", lastActive: "14 min ago" },
  { name: "Priya Nair", email: "priya@apexsolutions.com", role: "Analyst", status: "Away", lastActive: "1 h ago" },
  { name: "Amara Okafor", email: "amara@apexsolutions.com", role: "Support", status: "Active", lastActive: "6 min ago" },
  { name: "Lucas Meyer", email: "lucas.m@apexsolutions.com", role: "Viewer", status: "Invited", lastActive: "—" },
];

/* ---------- Chart series ---------- */

export const DAYS_30 = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2025, 4, 1 + i);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
});

const wave = (base: number, amp: number, growth: number, n: number, seed = 1) =>
  Array.from({ length: n }, (_, i) => Math.round(base + i * growth + Math.sin(i * 0.7 + seed) * amp + Math.cos(i * 1.9 + seed) * amp * 0.4));

export const CONVERSATION_SERIES = {
  ai: wave(640, 70, 9, 30, 1),
  human: wave(110, 22, -1, 30, 3),
};

export const REVENUE = {
  "7d": { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], actual: [8.2, 9.1, 8.7, 10.4, 11.2, 7.9, 8.8], forecast: [8.0, 8.6, 8.9, 9.3, 9.8, 8.1, 8.5] },
  "30d": { labels: DAYS_30, actual: wave(8, 1.1, 0.12, 30, 2).map((v) => v + 0.4), forecast: wave(8, 0.4, 0.1, 30, 5) },
  "90d": { labels: Array.from({ length: 13 }, (_, i) => `Week ${i + 1}`), actual: [52, 55, 58, 54, 61, 66, 64, 70, 74, 79, 77, 84, 88], forecast: [50, 53, 56, 58, 60, 63, 66, 68, 71, 74, 77, 80, 83] },
} as const;
