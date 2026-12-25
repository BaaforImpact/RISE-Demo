import type { Metadata } from "next";
import FieldService from "@/components/main/field-service";

export const metadata: Metadata = {
  title: "Field Service Reports | RISE",
  description:
    "Record and review industrial field inspections, maintenance work and service reports.",
};

export default function FieldServicePage() {
  return <FieldService />;
}