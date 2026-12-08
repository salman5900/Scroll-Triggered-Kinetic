import type { Metadata } from "next";
import ArchiveCatalog from "@/components/ArchiveCatalog";

export const metadata: Metadata = {
  title: "ARCHIVE (16) // KINETIC ATELIER — SEASON 26",
  description:
    "Explore all 16 Season 26 Kinetic Atelier footwear silhouettes across Runners, Boots, and Atelier Editions.",
};

export default function ArchivePage() {
  return <ArchiveCatalog />;
}
