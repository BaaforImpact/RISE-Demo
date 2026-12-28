import type { Metadata } from "next";
import Clients from "@/components/main/clients";

export const metadata: Metadata = {
    title: "Clients",
    description:
        "View RISE client organisations and their associated sites, equipment and projects.",
};

export default function ClientsPage() {
    return <Clients />;
}