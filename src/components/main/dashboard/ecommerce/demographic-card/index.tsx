"use client";

import {
  projects,
  clients,
} from "@/components/main/shared/rise-data";

const representedClients = clients
  .map((client) => ({
    ...client,
    projectCount: projects.filter(
      (project) => project.clientId === client.id,
    ).length,
  }))
  .filter((client) => client.projectCount > 0)
  .sort((a, b) => b.projectCount - a.projectCount);

export default function DemographicCard() {
  const totalProjects = projects.length;

  return (
    <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/3">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Client Project Distribution
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Documented project records grouped by client.
        </p>
      </div>

      <div className="my-8">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Represented clients
        </p>

        <h2 className="mt-2 text-3xl font-bold text-gray-800 dark:text-white/90">
          {representedClients.length}
        </h2>

        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Across {totalProjects} documented projects
        </p>
      </div>

      <div className="space-y-6">
        {representedClients.map((client) => {
          const percentage =
            totalProjects > 0
              ? (client.projectCount / totalProjects) * 100
              : 0;

          return (
            <div key={client.id}>
              <div className="flex items-start justify-between gap-3">
                <p className="max-w-[75%] text-sm font-medium text-gray-700 dark:text-gray-300">
                  {client.name}
                </p>

                <span className="text-sm font-semibold text-gray-800 dark:text-white/90">
                  {client.projectCount}
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                <div
                  className="h-full rounded-full bg-brand-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-sm font-medium text-gray-800 dark:text-white/90">
          Client coverage
        </p>

        <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
          This view includes only clients linked to the five projects
          currently represented in the demo dataset. It is not a complete
          client portfolio or a measure of contract value.
        </p>
      </div>
    </div>
  );
}
