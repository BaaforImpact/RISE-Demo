"use client";

import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  projects,
  getClient,
  getSite,
  getProjectAssets,
} from "@/components/main/shared/rise-data";

const statusStyles: Record<string, string> = {
  Completed:
    "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400",
  Documented:
    "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  "In Progress":
    "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400",
  Pending:
    "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  Upcoming:
    "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
};

export default function RecentOrders() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pt-4 pb-3 sm:px-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Documented Projects
          </h3>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Projects, clients, equipment and sites represented in the demo
            dataset.
          </p>
        </div>

        <Link
          href="/work-orders"
          className="text-sm font-medium text-brand-500 hover:text-brand-600"
        >
          View work orders →
        </Link>
      </div>

      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-y border-gray-100 dark:border-gray-800">
            <TableRow>
              {[
                "Project",
                "Client",
                "Equipment",
                "Site",
                "Status",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  isHeader
                  className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {projects.map((project) => {
              const client = getClient(project.clientId);
              const site = getSite(project.siteId);
              const projectAssets = getProjectAssets(project);

              return (
                <TableRow key={project.id}>
                  <TableCell className="min-w-52 py-3">
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                      {project.title}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {project.reference}
                    </p>
                  </TableCell>

                  <TableCell className="min-w-40 py-3">
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {client?.name ?? "Not specified"}
                    </span>
                  </TableCell>

                  <TableCell className="min-w-44 py-3">
                    <div className="space-y-1">
                      {projectAssets.map((asset) => (
                        <p
                          key={asset.id}
                          className="text-sm text-gray-700 dark:text-gray-300"
                        >
                          {asset.name} {asset.model}
                        </p>
                      ))}
                    </div>
                  </TableCell>

                  <TableCell className="min-w-36 py-3">
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {site?.name ?? "Not specified"}
                    </span>
                  </TableCell>

                  <TableCell className="py-3">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[project.status] ??
                        statusStyles.Documented
                      }`}
                    >
                      {project.status}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="mt-3 border-t border-gray-100 pt-3 dark:border-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Project records are drawn from the shared R.I.S.E. demo dataset;
          they are not a live activity feed.
        </p>
      </div>
    </div>
  );
}
