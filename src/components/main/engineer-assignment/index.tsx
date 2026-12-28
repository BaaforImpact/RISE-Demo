
"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { BoxIcon, UsersIcon } from "@/icons";

import MetricCard from "../dashboard/ecommerce/metrics/metric-card";

import type { Engineer } from "./data";
import type { WorkOrder } from "../work-orders/data";

import {
  assignWorkOrderToEngineer,
  getEngineers,
  getWorkOrders,
  subscribeWorkOrders,
} from "../shared/workflow-store";

const availabilityStyles = {
  Available:
    "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
  Assigned:
    "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  "On Leave":
    "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

const columns = [
  "Work Order",
  "Project",
  "Client",
  "Equipment",
  "Location",
  "Assigned Engineer",
  "Priority",
  "Status",
  "Due Date",
  "Action",
];

const panelClassName =
  "rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]";

const headingClassName =
  "text-lg font-semibold text-gray-800 dark:text-white";

const mutedClassName = "text-sm text-gray-500 dark:text-gray-400";

const cellClassName = "px-5 py-4 text-gray-600 dark:text-gray-300";

const strongClassName = "font-medium text-gray-800 dark:text-white";

function EngineerCard({ engineer }: { engineer: Engineer }) {
  return (
    <div className={`${panelClassName} p-5`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar className="size-11">
            <AvatarFallback className="bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              {engineer.initials}
            </AvatarFallback>
          </Avatar>

          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white">
              {engineer.name}
            </h3>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              {engineer.id}
            </p>
          </div>
        </div>

        <Badge className={availabilityStyles[engineer.status]}>
          {engineer.status}
        </Badge>
      </div>

      <p className="mt-4 text-sm font-medium text-gray-700 dark:text-gray-300">
        {engineer.role}
      </p>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {engineer.location}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {engineer.specialization.map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-white/10 dark:text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Active Jobs
          </p>
          <p className="mt-1 font-semibold text-gray-800 dark:text-white">
            {engineer.activeJobs}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Completed Jobs
          </p>
          <p className="mt-1 font-semibold text-gray-800 dark:text-white">
            {engineer.completedJobs}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function EngineerAssignment() {
  const orders = useSyncExternalStore(
    subscribeWorkOrders,
    getWorkOrders,
    getWorkOrders,
  );

  const engineers = useSyncExternalStore(
    subscribeWorkOrders,
    getEngineers,
    getEngineers,
  );

  const [selectedOrder, setSelectedOrder] = useState<WorkOrder | null>(null);
  const [selectedEngineer, setSelectedEngineer] = useState("");
  const [search, setSearch] = useState("");

  const availableEngineers = engineers.filter(
    ({ status }) => status === "Available",
  );

  const query = search.trim().toLowerCase();

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) =>
        [
          order.id,
          order.projectReference,
          order.projectTitle,
          order.client,
          order.equipment,
          order.equipmentId,
          order.location,
          order.assignedTo,
        ].some((value) => value.toLowerCase().includes(query)),
      ),
    [orders, query],
  );

  const unassignedCount = orders.filter(
    ({ assignedTo }) =>
      !assignedTo ||
      assignedTo === "Unassigned" ||
      assignedTo === "Not Assigned",
  ).length;

  const countByStatus = (status: Engineer["status"]) =>
    engineers.filter((engineer) => engineer.status === status).length;

  const openDialog = (order: WorkOrder) => {
    setSelectedOrder(order);
    setSelectedEngineer("");
  };

  const closeDialog = () => {
    setSelectedOrder(null);
    setSelectedEngineer("");
  };

  const handleAssign = () => {
    if (!selectedOrder || !selectedEngineer) return;

    assignWorkOrderToEngineer(selectedOrder.id, selectedEngineer);
    closeDialog();
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Engineer Assignment
        </h1>

        <p className={`mt-1 ${mutedClassName}`}>
          Manage field engineer availability, workload and work order assignments.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <MetricCard
          icon={<UsersIcon />}
          title="Total Engineers"
          value={String(engineers.length)}
        />

        <MetricCard
          icon={<UsersIcon />}
          title="Available"
          value={String(countByStatus("Available"))}
        />

        <MetricCard
          icon={<UsersIcon />}
          title="Currently Assigned"
          value={String(countByStatus("Assigned"))}
        />

        <MetricCard
          icon={<BoxIcon />}
          title="Unassigned Work Orders"
          value={String(unassignedCount)}
        />
      </div>

      {/* Engineer roster */}
      <div className="space-y-4">
        <div>
          <h2 className={headingClassName}>Field Engineering Team</h2>

          <p className={`mt-1 ${mutedClassName}`}>
            Engineer profiles and current availability.
          </p>
        </div>

        {engineers.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {engineers.map((engineer) => (
              <EngineerCard key={engineer.id} engineer={engineer} />
            ))}
          </div>
        ) : (
          <div className={`${panelClassName} p-8 text-center`}>
            <UsersIcon className="mx-auto mb-3 size-9 text-gray-400" />

            <h3 className="font-semibold text-gray-800 dark:text-white">
              Engineer roster not available
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500 dark:text-gray-400">
              The official RISE engineer list has not been provided.
              Engineer profiles and assignments will be enabled once
              the verified staff details are available.
            </p>

            <p className="mt-3 text-xs text-gray-400">
              Required details: name, designation, specialization,
              availability and contact information.
            </p>
          </div>
        )}
      </div>

      {/* Work order assignments */}
      <div className={panelClassName}>
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={headingClassName}>Work Order Assignments</h2>

            <p className={`mt-1 ${mutedClassName}`}>
              Work orders linked to the available RISE project records and service requests.
            </p>
          </div>

          <Input
            placeholder="Search work orders..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1250px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                {columns.map((column) => (
                  <th key={column} className="px-5 py-4 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredOrders.map((order) => {
                const isUnassigned =
                  !order.assignedTo ||
                  order.assignedTo === "Unassigned" ||
                  order.assignedTo === "Not Assigned";

                return (
                  <tr key={order.id}>
                    <td className={`px-5 py-4 ${strongClassName}`}>
                      {order.id}
                      <p className="mt-1 text-xs font-normal text-gray-500 dark:text-gray-400">
                        {order.projectReference}
                      </p>
                    </td>

                    <td className="max-w-[220px] px-5 py-4 text-gray-600 dark:text-gray-300">
                      {order.projectTitle}
                    </td>

                    <td className={cellClassName}>{order.client}</td>

                    <td className="px-5 py-4">
                      <p className={strongClassName}>{order.equipment}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {order.equipmentId}
                      </p>
                    </td>

                    <td className={cellClassName}>{order.location}</td>

                    <td className={cellClassName}>
                      {order.assignedTo || "Unassigned"}
                    </td>

                    <td className={cellClassName}>{order.priority}</td>

                    <td className={cellClassName}>{order.status}</td>

                    <td className={cellClassName}>{order.dueDate}</td>

                    <td className={cellClassName}>
                      {isUnassigned ? (
                        <Button
                          size="sm"
                          onClick={() => openDialog(order)}
                          disabled={availableEngineers.length === 0}
                        >
                          Assign
                        </Button>
                      ) : (
                        <Badge className={availabilityStyles.Assigned}>
                          Assigned
                        </Badge>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No matching work orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-3 dark:border-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Work orders and engineer assignments use shared frontend demo state.
            Priority and due dates reflect the available work order records.
          </p>
        </div>
      </div>

      {/* Assignment dialog */}
      <Dialog
        open={!!selectedOrder}
        onOpenChange={(open) => !open && closeDialog()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Field Engineer</DialogTitle>

            <DialogDescription>
              Select an available engineer for this maintenance work order.
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.04]">
                <p className={strongClassName}>
                  {selectedOrder.id} — {selectedOrder.equipment}
                </p>

                <p className={`mt-1 ${mutedClassName}`}>
                  {selectedOrder.location}
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="engineer"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Select Engineer
                </label>

                <select
                  id="engineer"
                  value={selectedEngineer}
                  onChange={(event) =>
                    setSelectedEngineer(event.target.value)
                  }
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none dark:border-gray-700 dark:text-white"
                  disabled={availableEngineers.length === 0}
                >
                  <option value="">
                    {availableEngineers.length > 0
                      ? "Choose an engineer"
                      : "No engineer records available"}
                  </option>

                  {availableEngineers.map(
                    ({ id, name, role, activeJobs }) => (
                      <option key={id} value={id}>
                        {name} — {role} ({activeJobs} active jobs)
                      </option>
                    ),
                  )}
                </select>

                {availableEngineers.length === 0 && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    No engineers are currently available for assignment.
                  </p>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Close
            </Button>

            <Button
              disabled={!selectedEngineer}
              onClick={handleAssign}
            >
              Confirm Assignment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
