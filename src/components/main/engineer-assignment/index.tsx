"use client";

import { useState } from "react";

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
import {
  assignmentWorkOrders,
  engineers,
  type AssignmentWorkOrder,
  type Engineer,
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

const columns = ["Work Order", "Equipment", "Location", "Priority", "Assigned Engineer", "Due Date", "Action"];

const panelClassName =
  "rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]";
const headingClassName = "text-lg font-semibold text-gray-800 dark:text-white";
const mutedClassName = "text-sm text-gray-500 dark:text-gray-400";
const cellClassName = "px-5 py-4 text-gray-600 dark:text-gray-300";
const strongClassName = "font-medium text-gray-800 dark:text-white";

const availableEngineers = engineers.filter(({ status }) => status !== "On Leave");

const countByStatus = (status: Engineer["status"]) =>
  engineers.filter((engineer) => engineer.status === status).length;

function EngineerCard({ engineer }: { engineer: Engineer }) {
  const jobStats = [
    { label: "Active Jobs", value: engineer.activeJobs },
    { label: "Completed Jobs", value: engineer.completedJobs },
  ];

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
            <h3 className="font-semibold text-gray-800 dark:text-white">{engineer.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{engineer.id}</p>
          </div>
        </div>

        <Badge className={availabilityStyles[engineer.status]}>{engineer.status}</Badge>
      </div>

      <p className="mt-4 text-sm font-medium text-gray-700 dark:text-gray-300">{engineer.role}</p>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{engineer.location}</p>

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
        {jobStats.map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
            <p className="mt-1 font-semibold text-gray-800 dark:text-white">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EngineerAssignment() {
  const [orders, setOrders] = useState(assignmentWorkOrders);
  const [selectedOrder, setSelectedOrder] = useState<AssignmentWorkOrder | null>(null);
  const [selectedEngineer, setSelectedEngineer] = useState("");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const filteredOrders = orders.filter(({ id, equipment, equipmentId, location, assignedTo }) =>
    [id, equipment, equipmentId, location, assignedTo].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );

  const unassignedCount = orders.filter(({ assignedTo }) => assignedTo === "Not Assigned").length;

  const openDialog = (order: AssignmentWorkOrder) => {
    setSelectedOrder(order);
    setSelectedEngineer("");
  };

  const closeDialog = () => {
    setSelectedOrder(null);
    setSelectedEngineer("");
  };

  const handleAssign = () => {
    const engineer = engineers.find(({ id }) => id === selectedEngineer);

    if (!selectedOrder || !engineer) return;

    setOrders((previous) =>
      previous.map((order) =>
        order.id === selectedOrder.id
          ? { ...order, assignedTo: engineer.name, status: "Assigned" }
          : order,
      ),
    );
    closeDialog();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Engineer Assignment
        </h1>
        <p className={`mt-1 ${mutedClassName}`}>
          Manage field engineer availability, workload and work order assignments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <MetricCard icon={<UsersIcon />} title="Total Engineers" value={String(engineers.length)} />
        <MetricCard icon={<UsersIcon />} title="Available" value={String(countByStatus("Available"))} />
        <MetricCard icon={<UsersIcon />} title="Currently Assigned" value={String(countByStatus("Assigned"))} />
        <MetricCard icon={<BoxIcon />} title="Unassigned Work Orders" value={String(unassignedCount)} />
      </div>

      <div className="space-y-4">
        <div>
          <h2 className={headingClassName}>Field Engineering Team</h2>
          <p className={`mt-1 ${mutedClassName}`}>Engineer profiles and current availability.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {engineers.map((engineer) => (
            <EngineerCard key={engineer.id} engineer={engineer} />
          ))}
        </div>
      </div>

      <div className={panelClassName}>
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={headingClassName}>Work Order Assignments</h2>
            <p className={`mt-1 ${mutedClassName}`}>
              Allocate engineers to pending and active work orders.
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
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                {columns.map((column) => (
                  <th key={column} className="px-5 py-4 font-medium">{column}</th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className={`px-5 py-4 ${strongClassName}`}>{order.id}</td>
                  <td className="px-5 py-4">
                    <p className={strongClassName}>{order.equipment}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{order.equipmentId}</p>
                  </td>
                  <td className={cellClassName}>{order.location}</td>
                  <td className="px-5 py-4">
                    <Badge className={priorityStyles[order.priority]}>{order.priority}</Badge>
                  </td>
                  <td className={cellClassName}>{order.assignedTo}</td>
                  <td className={cellClassName}>{order.dueDate}</td>
                  <td className="px-5 py-4">
                    <Button size="sm" variant="outline" onClick={() => openDialog(order)}>
                      {order.assignedTo === "Not Assigned" ? "Assign" : "Reassign"}
                    </Button>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="px-5 py-10 text-center text-gray-500">
                    No matching work orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && closeDialog()}>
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
                <p className={strongClassName}>
                  {selectedOrder.id} — {selectedOrder.equipment}
                </p>
                <p className={`mt-1 ${mutedClassName}`}>{selectedOrder.location}</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="engineer" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Select Engineer
                </label>

                <select
                  id="engineer"
                  value={selectedEngineer}
                  onChange={(event) => setSelectedEngineer(event.target.value)}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none dark:border-gray-700 dark:text-white"
                >
                  <option value="">Choose an engineer</option>
                  {availableEngineers.map(({ id, name, role, activeJobs }) => (
                    <option key={id} value={id}>
                      {name} — {role} ({activeJobs} active jobs)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Cancel
            </Button>
            <Button disabled={!selectedEngineer} onClick={handleAssign}>
              Confirm Assignment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}