import type { Metadata } from "next";
import ServiceRequests from "@/components/main/service-requests";

export const metadata: Metadata = {
  title: "Service Requests | RISE",
  description:
    "Review, manage and approve industrial maintenance service requests.",
};

export default function ServiceRequestsPage() {
  return <ServiceRequests />;
}
