import type { Metadata } from "next";
import JobClosure from "@/components/main/job-closure";

export const metadata: Metadata = {
  title: "Job Closure & Costing | RISE",
  description:
    "Review completed maintenance jobs, verify labour and material costs, and finalize work order closure.",
};

export default function JobClosurePage() {
  return <JobClosure />;
}