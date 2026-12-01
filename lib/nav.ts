import {
  BarChart3,
  BookOpen,
  Handshake,
  LayoutDashboard,
  Megaphone,
  MessagesSquare,
  PhoneCall,
  Plug,
  Settings,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  description: string;
}

export const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", href: "/overview", icon: LayoutDashboard, description: "Performance across every channel" },
      { label: "Conversations", href: "/conversations", icon: MessagesSquare, badge: 12, description: "AI support inbox" },
      { label: "Contacts", href: "/contacts", icon: Users, description: "Leads, scores and engagement" },
      { label: "Deals", href: "/deals", icon: Handshake, description: "Sales pipeline" },
      { label: "Workflows", href: "/workflows", icon: Workflow, description: "Automation builder" },
      { label: "Campaigns", href: "/campaigns", icon: Megaphone, description: "Email, SMS and WhatsApp campaigns" },
    ],
  },
  {
    label: "AI",
    items: [
      { label: "Voice Agents", href: "/voice-agents", icon: PhoneCall, description: "Inbound and outbound AI calling" },
      { label: "Knowledge Base", href: "/knowledge-base", icon: BookOpen, description: "Documents the assistant answers from" },
      { label: "Analytics", href: "/analytics", icon: BarChart3, description: "Revenue, funnel and AI metrics" },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Integrations", href: "/integrations", icon: Plug, description: "Connected apps and services" },
      { label: "Settings", href: "/settings", icon: Settings, description: "Workspace, team, billing and API keys" },
    ],
  },
];

export const ALL_NAV = NAV_GROUPS.flatMap((group) => group.items);

export const CURRENT_USER = { name: "Olivia Bennett", role: "Admin", email: "olivia@nexaflow.app", workspace: "Apex Solutions" };
