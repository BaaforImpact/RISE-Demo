import type { Metadata } from "next";
import EquipmentHistory from "@/components/main/equipment-history";

export const metadata: Metadata = {
  title: "Equipment History",
  description:
    "Review equipment service history, work orders, field service reports and job closure records.",
};

export default function EquipmentHistoryPage() {
  return <EquipmentHistory />;
}