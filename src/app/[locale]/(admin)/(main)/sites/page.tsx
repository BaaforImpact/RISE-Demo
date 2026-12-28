import type { Metadata } from "next";
import Sites from "@/components/main/sites";

export const metadata: Metadata = {
  title: "Sites",
  description:
    "View RISE client sites, registered equipment and service projects.",
};

export default function SitesPage() {
  return <Sites />;
}