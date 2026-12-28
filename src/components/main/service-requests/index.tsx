"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BoxIcon, UsersIcon } from "@/icons";
import MetricCard from "../dashboard/ecommerce/metrics/metric-card";
import { priorityStyles, statusStyles } from "./constants";
import { serviceRequests, type ServiceRequest } from "./data";
import RequestDetails from "./request-details";
import CreateRequestModal from "./create-request-modal";
import { addWorkOrderFromRequest } from "../shared/workflow-store";
const columns = ["Request", "Equipment", "Location", "Reported By", "Priority", "Status", "Action"];

const selectClassName =
    "h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-700 outline-none dark:border-gray-700 dark:text-gray-300";

const getNextId = (requests: ServiceRequest[]) => {
    const sample = requests[0]?.id ?? "SR-000";
    const digits = sample.match(/\d+$/)?.[0] ?? "";
    const highest = Math.max(0, ...requests.map(({ id }) => Number(id.match(/\d+$/)?.[0] ?? 0)));

    return sample.slice(0, sample.length - digits.length) + String(highest + 1).padStart(digits.length, "0");
};

export default function ServiceRequests() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

    const [requests, setRequests] = useState<ServiceRequest[]>(serviceRequests);
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const countByStatus = (status: ServiceRequest["status"]) =>
        requests.filter((request) => request.status === status).length;

    const urgentCount = requests.filter(
        ({ priority }) => priority === "High" || priority === "Critical",
    ).length;

    const createRequest = (values: Omit<ServiceRequest, "id" | "date" | "status">) => {
        setRequests((previous) => [
            {
                ...values,
                id: getNextId(previous),
                date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
                status: "New",
            },
            ...previous,
        ]);
    };
    const approveRequest = (requestId: string) => {
        const request = requests.find((item) => item.id === requestId);

        if (!request || request.status === "Approved" || request.status === "Rejected") {
            return;
        }

        // Create a work order before marking the request as approved.
        addWorkOrderFromRequest(request);

        const updatedRequest: ServiceRequest = {
            ...request,
            status: "Approved",
        };

        setRequests((previous) =>
            previous.map((item) =>
                item.id === requestId ? updatedRequest : item
            )
        );

        setSelectedRequest(updatedRequest);
    };
    const searchText = search.trim().toLowerCase();

    const filteredRequests = requests.filter((request) => {
        const { id, equipment, equipmentId, location, reportedBy, status, priority } = request;

        return (
            [id, equipment, equipmentId, location, reportedBy]
                .join(" ")
                .toLowerCase()
                .includes(searchText) &&
            (statusFilter === "All" || status === statusFilter) &&
            (priorityFilter === "All" || priority === priorityFilter)
        );
    });

    const resetFilters = () => {
        setSearch("");
        setStatusFilter("All");
        setPriorityFilter("All");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                        Service Requests
                    </h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Review and manage incoming maintenance and repair requests.
                    </p>
                </div>
                <Button onClick={() => setIsCreateOpen(true)}>Create Service Request</Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
                <MetricCard icon={<BoxIcon />} title="Total Requests" value={String(requests.length)} />
                <MetricCard icon={<BoxIcon />} title="New Requests" value={String(countByStatus("New"))} />
                <MetricCard icon={<UsersIcon />} title="Under Review" value={String(countByStatus("Under Review"))} />
                <MetricCard
                    icon={<UsersIcon />}
                    title="Urgent Requests"
                    value={String(urgentCount)}
                    badge={
                        <span className="rounded-full bg-error-50 px-2.5 py-1 text-xs font-medium text-error-600 dark:bg-error-500/15 dark:text-error-400">
                            High + Critical
                        </span>
                    }
                />
            </div>

            {/* Requests Table */}
            <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 xl:flex-row xl:items-center xl:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                            All Service Requests
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Track and review submitted maintenance requests.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                        <Input
                            placeholder="Search request, equipment or location..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            className="w-full sm:w-72"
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
                        <Button variant="outline" onClick={resetFilters}>
                            Reset Filters
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1050px] text-left text-sm">
                        <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
                            <tr className="text-xs text-gray-500 dark:text-gray-400">
                                {columns.map((column) => (
                                    <th key={column} className="px-5 py-4 font-medium">{column}</th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            {filteredRequests.map((request) => (
                                <tr key={request.id}>
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-brand-500">{request.id}</p>
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            {request.date}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        <p className="font-medium text-gray-800 dark:text-white">
                                            {request.equipment}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            {request.equipmentId}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                                        {request.location}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                                        {request.reportedBy}
                                    </td>

                                    <td className="px-5 py-4">
                                        <Badge className={priorityStyles[request.priority]}>
                                            {request.priority}
                                        </Badge>
                                    </td>

                                    <td className="px-5 py-4">
                                        <Badge className={statusStyles[request.status]}>
                                            {request.status}
                                        </Badge>
                                    </td>

                                    <td className="px-5 py-4">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => setSelectedRequest(request)}
                                        >
                                            View
                                        </Button>
                                    </td>
                                </tr>
                            ))}

                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan={columns.length} className="px-5 py-10 text-center text-gray-500">
                                        No service requests match your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="border-t border-gray-200 px-5 py-4 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
                    Showing {filteredRequests.length} of {requests.length} requests
                </p>
            </div>

            {selectedRequest && (
                <RequestDetails
                    request={selectedRequest}
                    onClose={() => setSelectedRequest(null)}
                    onApprove={() => approveRequest(selectedRequest.id)}
                />
            )}

            <CreateRequestModal
                open={isCreateOpen}
                onOpenChange={setIsCreateOpen}
                onCreate={createRequest}
            />
        </div>
    );
}