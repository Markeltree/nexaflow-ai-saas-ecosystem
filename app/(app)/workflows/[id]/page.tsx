import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WORKFLOWS } from "@/lib/data";
import Builder from "./Builder";

export function generateStaticParams() {
  return WORKFLOWS.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: WORKFLOWS.find((w) => w.id === id)?.name ?? "Workflow" };
}

export default async function WorkflowPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const workflow = WORKFLOWS.find((w) => w.id === id);
  if (!workflow) notFound();
  return <Builder workflow={workflow} />;
}
