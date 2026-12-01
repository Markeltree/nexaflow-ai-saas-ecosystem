import type { Metadata } from "next";
import Pipeline from "./Pipeline";

export const metadata: Metadata = { title: "Deals" };

export default function DealsPage() {
  return <Pipeline />;
}
