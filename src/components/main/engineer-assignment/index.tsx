"use client";
import { useMemo, useState } from "react";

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

import {
  engineers,
  assignmentWorkOrders,
  type Engineer,
  type AssignmentWorkOrder,
} from "./data";

const priorityStyles = {
  Critical: "bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400",
  High: "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  Medium: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  Low: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

const availabilityStyles = {
  Available: "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
  Assigned: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  "On Leave": "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

function MetricCard({
  title,
  value,
  description,
}: {
  title: string;
  value: number;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <h3 className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
        {value}
      </h3>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default function EngineerAssignment() {
  const [orders, setOrders] = useState(assignmentWorkOrders);
  const [selectedOrder, setSelectedOrder] =
    useState<AssignmentWorkOrder | null>(null);
  const [selectedEngineer, setSelectedEngineer] = useState("");
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    const query = search.toLowerCase();

    return orders.filter((order) =>
      [
        order.id,
        order.equipment,
        order.equipmentId,
        order.location,
        order.assignedTo,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [orders, search]);

  const availableEngineers = engineers.filter(
    (engineer) => engineer.status !== "On Leave",
  );

  const handleAssign = () => {
    if (!selectedOrder || !selectedEngineer) return;

    const engineer = engineers.find(
      (item) => item.id === selectedEngineer,
    );

    if (!engineer) return;

    setOrders((previous) =>
      previous.map((order) =>
        order.id === selectedOrder.id
          ? {
              ...order,
              assignedTo: engineer.name,
              status: "Assigned",
            }
          : order,
      ),
    );

    setSelectedOrder(null);
    setSelectedEngineer("");
  };

  const availableCount = engineers.filter(
    (engineer) => engineer.status === "Available",
  ).length;

  const assignedCount = engineers.filter(
    (engineer) => engineer.status === "Assigned",
  ).length;

  const unassignedCount = orders.filter(
    (order) => order.assignedTo === "Not Assigned",
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Engineer Assignment
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage field engineer availability, workload and work order assignments.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Engineers"
          value={engineers.length}
          description="Registered field engineers"
        />
        <MetricCard
          title="Available"
          value={availableCount}
          description="Ready for new assignments"
        />
        <MetricCard
          title="Currently Assigned"
          value={assignedCount}
          description="Engineers with active workloads"
        />
        <MetricCard
          title="Unassigned Work Orders"
          value={unassignedCount}
          description="Awaiting engineer allocation"
        />
      </div>

      {/* Engineer Cards */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Field Engineering Team
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Engineer profiles and current availability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {engineers.map((engineer: Engineer) => (
            <div
              key={engineer.id}
              className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
            >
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
          ))}
        </div>
      </div>

      {/* Assignment Table */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Work Order Assignments
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Allocate engineers to pending and active work orders.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search work orders..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none dark:border-gray-700 dark:text-white sm:w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Work Order</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Location</th>
                <th className="px-5 py-4 font-medium">Priority</th>
                <th className="px-5 py-4 font-medium">Assigned Engineer</th>
                <th className="px-5 py-4 font-medium">Due Date</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-5 py-4 font-medium text-gray-800 dark:text-white">
                    {order.id}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {order.equipment}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {order.equipmentId}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {order.location}
                  </td>
                  <td className="px-5 py-4">
                    <Badge className={priorityStyles[order.priority]}>
                      {order.priority}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {order.assignedTo}
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {order.dueDate}
                  </td>
                  <td className="px-5 py-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedOrder(order);
                        setSelectedEngineer("");
                      }}
                    >
                      {order.assignedTo === "Not Assigned"
                        ? "Assign"
                        : "Reassign"}
                    </Button>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No matching work orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assignment Dialog */}
      <Dialog
        open={!!selectedOrder}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedOrder(null);
            setSelectedEngineer("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Field Engineer</DialogTitle>
            <DialogDescription>
              Select an engineer for this maintenance work order.
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.04]">
                <p className="font-medium text-gray-800 dark:text-white">
                  {selectedOrder.id} — {selectedOrder.equipment}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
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
                  onChange={(event) => setSelectedEngineer(event.target.value)}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none dark:border-gray-700 dark:text-white"
                >
                  <option value="">Choose an engineer</option>
                  {availableEngineers.map((engineer) => (
                    <option key={engineer.id} value={engineer.id}>
                      {engineer.name} — {engineer.role} ({engineer.activeJobs} active jobs)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setSelectedOrder(null)}
            >
              Cancel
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
