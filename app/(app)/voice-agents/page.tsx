import type { Metadata } from "next";
import VoiceAgentsView from "./VoiceAgentsView";

export const metadata: Metadata = { title: "Voice Agents" };

export default function VoiceAgentsPage() {
  return <VoiceAgentsView />;
}
