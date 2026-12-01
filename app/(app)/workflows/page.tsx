import type { Metadata } from "next";
import WorkflowList from "./WorkflowList";

export const metadata: Metadata = { title: "Workflows" };

export default function WorkflowsPage() {
  return <WorkflowList />;
}
