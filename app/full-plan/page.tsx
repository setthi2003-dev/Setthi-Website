import { Metadata } from "next";
import PitchDeckViewer from "@/components/PitchDeckViewer";
import { FULL_DECK_CONFIG } from "@/lib/pitchDeckData";

export const metadata: Metadata = {
  title: "Setthi — Pre-Seed Pitch Deck (13 Slides)",
  description:
    "Personal Finance AI. Ask one question. Get a clear picture of your money. 13-Slide Pre-Seed Pitch Deck.",
};

export default function FullPlanPage() {
  return <PitchDeckViewer config={FULL_DECK_CONFIG} />;
}
