import type { Metadata } from "next";
import WorkOrders from "@/components/main/work-orders";

export const metadata: Metadata = {
  title: "Work Orders | RISE",
  description:
    "Manage industrial maintenance work orders, engineer assignments and job execution.",
};

export default function WorkOrdersPage() {
  return <WorkOrders />;
}