import type { Metadata } from "next";
import EngineerAssignment from "@/components/main/engineer-assignment";

export const metadata: Metadata = {
  title: "Engineer Assignment | RISE",
  description:
    "Manage field engineer availability and allocate engineers to industrial maintenance work orders.",
};

export default function EngineerAssignmentPage() {
  return <EngineerAssignment />;
}