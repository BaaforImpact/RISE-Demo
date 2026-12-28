import type { Metadata } from "next";
import Equipment from "@/components/main/equipment";

export const metadata: Metadata = {
  title: "Equipment Register",
  description:
    "Manage RISE equipment records and their associated clients, sites and projects.",
};

export default function EquipmentPage() {
  return <Equipment />;
}