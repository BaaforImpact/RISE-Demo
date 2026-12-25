"use client";

import { BoxIcon, UsersIcon } from "@/icons";
import { useTranslations } from "next-intl";
import MetricCard from "./metric-card";

export default function EcommerceMetrics() {
  const t = useTranslations("ecommerce.metrics");

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      <MetricCard
        icon={<BoxIcon />}
        title={("Active Work Orders")}
        value="48"
        change="12%"
        direction="up"
      />

      <MetricCard
        icon={<UsersIcon />}
        title={("Open Service Requets")}
        value="16"
        badge={
          <span className="rounded-full bg-error-50 px-2.5 py-1 text-xs font-medium text-error-600 dark:bg-error-500/15 dark:text-error-400">
            8 Urgent
          </span>
        }
      />

      <MetricCard
        icon={<UsersIcon />}
        title={("Engineers Deployed")}
        value="23"
        change="3"
        direction="up"
      />

      <MetricCard
        icon={<BoxIcon />}
        title={("Jobs Completed")}
        value="124"
        change="18%"
        direction="up"
      />
    </div>
  );
}
