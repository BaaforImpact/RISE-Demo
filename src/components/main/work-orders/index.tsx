"use client";

import { useState } from "react";

import MetricCard from "../dashboard/ecommerce/metrics/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useRouter } from "@/i18n/navigation";
import { BoxIcon, UsersIcon } from "@/icons";

import { workOrders, type WorkOrderPriority, type WorkOrderStatus } from "./data";

const priorityStyles: Record<WorkOrderPriority, string> = {
  Critical: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  High: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  Medium: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  Low: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

const statusStyles: Record<WorkOrderStatus, string> = {
  Pending: "bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300",
  Assigned: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  "On Hold": "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  Completed: "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-400",
};

const columns = [
  "Work Order",
  "Equipment",
  "Location",
  "Assigned Engineer",
  "Priority",
  "Status",
  "Due Date",
];

const cellClassName =
  "whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300";

const selectClassName =
  "h-11 rounded-lg border border-gray-300 bg-transparent pl-3 pr-9 text-sm text-gray-800 dark:border-gray-700 dark:text-white";

const countByStatus = (status: WorkOrderStatus) =>
  String(workOrders.filter((order) => order.status === status).length);

export default function WorkOrders() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const searchValue = search.trim().toLowerCase();

  const filteredOrders = workOrders.filter((order) => {
    const matchesSearch = [
      order.id,
      order.requestId,
      order.equipment,
      order.equipmentId,
      order.location,
      order.assignedTo,
    ].some((value) => value.toLowerCase().includes(searchValue));

    return (
      matchesSearch &&
      (statusFilter === "All" || order.status === statusFilter) &&
      (priorityFilter === "All" || order.priority === priorityFilter)
    );
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Work Orders
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track project execution, equipment, service activities and work order progress.
          </p>
        </div>

        <Button>Create Work Order</Button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <MetricCard icon={<BoxIcon />} title="Total Work Orders" value={String(workOrders.length)} />
        <MetricCard icon={<BoxIcon />} title="In Progress" value={countByStatus("In Progress")} />
        <MetricCard icon={<UsersIcon />} title="Pending Assignment" value={countByStatus("Pending")} />
        <MetricCard icon={<BoxIcon />} title="Completed" value={countByStatus("Completed")} />
      </div>

      {/* Work Orders Table */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              All Work Orders
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              View and manage maintenance work orders.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Search work orders..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full sm:w-64"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className={selectClassName}
            >
              <option value="All">All Statuses</option>
              {Object.keys(statusStyles).map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>

            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              className={selectClassName}
            >
              <option value="All">All Priorities</option>
              {Object.keys(priorityStyles).map((priority) => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-200 dark:border-gray-800">
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column}
                    isHeader
                    className="whitespace-nowrap px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    {column}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className={cellClassName}>
                    <button
                      type="button"
                      onClick={() => router.push(`/work-orders/${order.id}`)}
                      className="text-left font-medium text-brand-500 hover:underline"
                    >
                      {order.id}
                      <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">
                        {order.requestId}
                      </span>
                    </button>
                  </TableCell>

                  <TableCell className={cellClassName}>
                    <p className="font-medium text-gray-800 dark:text-white/90">
                      {order.equipment}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Model: {order.model} · S/N: {order.serialNumber}
                    </p>
                  </TableCell>

                  <TableCell className={cellClassName}>{order.location}</TableCell>
                  <TableCell className={cellClassName}>{order.assignedTo}</TableCell>

                  <TableCell className={cellClassName}>
                    <Badge className={priorityStyles[order.priority]}>{order.priority}</Badge>
                  </TableCell>

                  <TableCell className={cellClassName}>
                    <Badge className={statusStyles[order.status]}>{order.status}</Badge>
                  </TableCell>

                  <TableCell className={cellClassName}>{order.dueDate}</TableCell>
                </TableRow>
              ))}

              {filteredOrders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={columns.length}>
                    <div className="py-8 text-center text-sm text-gray-500">
                      No work orders match your search.
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredOrders.length} of {workOrders.length} work orders
          </p>
        </div>
      </div>
    </div>
  );
}