"use client";

import { BoxIcon, UsersIcon } from "@/icons";
import MetricCard from "./metric-card";

import {
  projects,
  clients,
  assets,
} from "@/components/main/shared/rise-data";

import { fieldServiceReports } from "@/components/main/field-service/data";

const representedClientIds = new Set(
  projects.map((project) => project.clientId),
);

const projectAssetIds = new Set(
  projects.flatMap((project) => project.assetIds),
);

export default function EcommerceMetrics() {
  const completedProjects = projects.filter(
    (project) => project.status === "Completed",
  ).length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      <MetricCard
        icon={<BoxIcon />}
        title="Documented Projects"
        value={projects.length}
      />

      <MetricCard
        icon={<UsersIcon />}
        title="Represented Clients"
        value={representedClientIds.size}
        badge={
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            {clients.filter((client) =>
              representedClientIds.has(client.id),
            ).length}{" "}
            in project records
          </span>
        }
      />

      <MetricCard
        icon={<BoxIcon />}
        title="Project Assets"
        value={projectAssetIds.size}
      />

      <MetricCard
        icon={<BoxIcon />}
        title="Completed Projects"
        value={completedProjects}
        badge={
          <span className="rounded-full bg-success-50 px-2.5 py-1 text-xs font-medium text-success-600 dark:bg-success-500/15 dark:text-success-400">
            {fieldServiceReports.length} source reports
          </span>
        }
      />
    </div>
  );
}
