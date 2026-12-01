import type { Metadata } from "next";
import Inbox from "./Inbox";

export const metadata: Metadata = { title: "Conversations" };

export default function ConversationsPage() {
  return <Inbox />;
}
