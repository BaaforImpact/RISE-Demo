
"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { HorizontalSlideIcon } from "@/icons";

const recentWorkOrders = [
  {
    id: "WO-2026-001",
    equipment: "Hydraulic Pump HP-042",
    location: "North Industrial Plant",
    engineer: "Ahmed Khan",
    priority: "Critical",
    status: "In Progress",
  },
  {
    id: "WO-2026-002",
    equipment: "Compressor CP-018",
    location: "East Processing Unit",
    engineer: "Usman Ali",
    priority: "High",
    status: "Assigned",
  },
  {
    id: "WO-2026-003",
    equipment: "Cooling Tower CT-006",
    location: "Main Production Facility",
    engineer: "Hassan Raza",
    priority: "Medium",
    status: "Completed",
  },
  {
    id: "WO-2026-004",
    equipment: "Generator GN-012",
    location: "South Power Station",
    engineer: "Bilal Ahmed",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "WO-2026-005",
    equipment: "Industrial Motor MT-031",
    location: "North Industrial Plant",
    engineer: "Ali Hussain",
    priority: "Low",
    status: "Pending",
  },
];

const priorityStyles: Record<string, string> = {
  Critical:
    "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400",
  High: "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400",
  Medium:
    "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  Low: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

const statusStyles: Record<string, string> = {
  "In Progress":
    "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  Assigned:
    "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400",
  Completed:
    "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400",
  Pending:
    "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

export default function RecentOrders() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pt-4 pb-3 sm:px-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recent Work Orders
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Latest maintenance and field service activities.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline">
            <HorizontalSlideIcon />
            Filter
          </Button>

          <Button variant="outline">
            See All
          </Button>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-y border-gray-100 dark:border-gray-800">
            <TableRow>
              {[
                "Work Order",
                "Equipment",
                "Location",
                "Engineer",
                "Priority",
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
            {recentWorkOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="py-3">
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {order.id}
                  </span>
                </TableCell>

                <TableCell className="py-3">
                  <span className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {order.equipment}
                  </span>
                </TableCell>

                <TableCell className="py-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {order.location}
                  </span>
                </TableCell>

                <TableCell className="py-3">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {order.engineer}
                  </span>
                </TableCell>

                <TableCell className="py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[order.priority]}`}
                  >
                    {order.priority}
                  </span>
                </TableCell>

                <TableCell className="py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
