import type { Metadata } from "next";
import KnowledgeView from "./KnowledgeView";

export const metadata: Metadata = { title: "Knowledge Base" };

export default function KnowledgeBasePage() {
  return <KnowledgeView />;
}
