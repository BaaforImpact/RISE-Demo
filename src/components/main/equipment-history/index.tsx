
"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import {
  assets,
  clients,
  projects,
  sites,
} from "../shared/rise-data";

import {
  getWorkOrders,
  subscribeWorkOrders,
  getFieldServiceReports,
  subscribeFieldServiceReports,
} from "../shared/workflow-store";

import type { ClosureStatus } from "../job-closure/data";

export default function EquipmentHistory() {
  const [search, setSearch] = useState("");
  const [selectedAssetId, setSelectedAssetId] = useState(
    assets[0]?.id ?? "",
  );

  const workOrders = useSyncExternalStore(
    subscribeWorkOrders,
    getWorkOrders,
    getWorkOrders,
  );

  const fieldServiceReports = useSyncExternalStore(
    subscribeFieldServiceReports,
    getFieldServiceReports,
    getFieldServiceReports,
  );

  const jobClosures = fieldServiceReports.map((report) => {
    const costing = report.costing;

    const parseAmount = (value?: string) => {
      if (!value || value === "Not provided") return null;

      const amount = Number(value.replace(/[^0-9.-]/g, ""));
      return Number.isFinite(amount) ? amount : null;
    };

    const hours = parseAmount(costing?.labourHours);
    const rate = parseAmount(costing?.hourlyRate);
    const parts = parseAmount(costing?.partsCost);
    const additional = parseAmount(costing?.additionalCost);

    const labour =
      hours !== null && rate !== null ? hours * rate : null;

    const total =
      labour !== null && parts !== null && additional !== null
        ? labour + parts + additional
        : null;

    const closureStatus: ClosureStatus =
      report.status === "Source Report"
        ? "Technical Record"
        : "Awaiting Review";

    return {
      id: report.id.startsWith("FSR-DEMO-")
        ? report.id.replace("FSR-", "JC-")
        : `JC-${report.id}`,
      projectId: report.projectId,
      closureStatus,
      workSummary: report.workPerformed,
      completionDate: report.serviceDate,
      totalCost:
        total !== null
          ? `PKR ${total.toLocaleString("en-PK")}`
          : "Not provided",
      sourceDocument: report.sourceDocument,
    };
  });

  const filteredAssets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return assets.filter((asset) => {
      const client = clients.find(
        (item) => item.id === asset.clientId,
      );

      const site = sites.find(
        (item) => item.id === asset.siteId,
      );

      return [
        asset.id,
        asset.name,
        asset.model,
        asset.serialNumber,
        asset.category,
        client?.name ?? "",
        site?.name ?? "",
      ].some((value) => value.toLowerCase().includes(query));
    });
  }, [search]);

  const selectedAsset = assets.find(
    (asset) => asset.id === selectedAssetId,
  );

  const selectedClient = clients.find(
    (client) => client.id === selectedAsset?.clientId,
  );

  const selectedSite = sites.find(
    (site) => site.id === selectedAsset?.siteId,
  );

  // Projects are the shared link between an asset and its service records.
  const assetProjects = projects.filter(
    (project) =>
      selectedAsset && project.assetIds.includes(selectedAsset.id),
  );

  const assetWorkOrders = workOrders.filter((order) =>
    assetProjects.some((project) => project.id === order.projectId),
  );

  const assetReports = fieldServiceReports.filter((report) =>
    assetProjects.some((project) => project.id === report.projectId),
  );

  const assetClosures = jobClosures.filter((closure) =>
    assetProjects.some((project) => project.id === closure.projectId),
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Completed":
      case "Closed":
      case "Submitted":
        return "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-400";

      case "In Progress":
      case "Assigned":
        return "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400";

      case "Pending":
      case "Awaiting Review":
        return "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400";

      case "Source Report":
      case "Technical Record":
        return "bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400";

      default:
        return "bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Equipment History
        </h1>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          View the service history, work orders, technical reports and
          closure records associated with each registered asset.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Registered Equipment",
            value: assets.length,
          },
          {
            label: "Service Projects",
            value: assetProjects.length,
          },
          {
            label: "Work Orders",
            value: assetWorkOrders.length,
          },
          {
            label: "Technical Reports",
            value: assetReports.length,
          },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {metric.label}
            </p>

            <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Asset selector */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="border-b border-gray-200 p-5 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Select Equipment
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Select an asset to inspect its associated service records.
          </p>

          <div className="mt-4">
            <Input
              placeholder="Search by equipment, asset ID, serial number or client..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Asset ID</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Serial Number</th>
                <th className="px-5 py-4 font-medium">Client</th>
                <th className="px-5 py-4 font-medium">Site</th>
                <th className="px-5 py-4 font-medium">Projects</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredAssets.map((asset) => {
                const client = clients.find(
                  (item) => item.id === asset.clientId,
                );

                const site = sites.find(
                  (item) => item.id === asset.siteId,
                );

                const projectCount = projects.filter(
                  (project) => project.assetIds.includes(asset.id),
                ).length;

                const isSelected = selectedAssetId === asset.id;

                return (
                  <tr
                    key={asset.id}
                    className={
                      isSelected
                        ? "bg-brand-50/50 dark:bg-brand-500/5"
                        : ""
                    }
                  >
                    <td className="px-5 py-4 font-medium text-brand-500">
                      {asset.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800 dark:text-white">
                        {asset.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {asset.model}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {asset.serialNumber}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {client?.name ?? "Not linked"}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {site?.name ?? "Not linked"}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {projectCount}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedAssetId(asset.id)}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                          isSelected
                            ? "border-brand-500 bg-brand-500 text-white"
                            : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/[0.05]"
                        }`}
                      >
                        {isSelected ? "Selected" : "View History"}
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredAssets.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No equipment matches your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredAssets.length} of {assets.length} assets
          </p>
        </div>
      </div>

      {/* Selected asset history */}
      {selectedAsset && (
        <div className="space-y-6">
          {/* Asset details */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Asset History · {selectedAsset.id}
                </p>

                <h2 className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
                  {selectedAsset.name}
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {selectedAsset.category}
                </p>
              </div>

              <Badge className="w-fit bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                Registered Asset
              </Badge>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Model",
                  value: selectedAsset.model,
                },
                {
                  label: "Serial Number",
                  value: selectedAsset.serialNumber,
                },
                {
                  label: "Client",
                  value: selectedClient?.name ?? "Not linked",
                },
                {
                  label: "Site",
                  value: selectedSite?.name ?? "Not linked",
                },
              ].map((detail) => (
                <div
                  key={detail.label}
                  className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]"
                >
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {detail.label}
                  </p>

                  <p className="mt-2 font-medium text-gray-800 dark:text-white">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* History summary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Associated Projects",
                value: assetProjects.length,
              },
              {
                label: "Work Orders",
                value: assetWorkOrders.length,
              },
              {
                label: "Field Service Reports",
                value: assetReports.length,
              },
              {
                label: "Job Closure Records",
                value: assetClosures.length,
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]"
              >
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {metric.label}
                </p>

                <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Service history */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                Service History
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Projects and operational records associated with this asset.
                Records are grouped by project; dates are shown only when
                available in the source data.
              </p>
            </div>

            {assetProjects.length > 0 ? (
              <div className="space-y-5">
                {assetProjects.map((project) => {
                  const projectWorkOrders = workOrders.filter(
                    (order) => order.projectId === project.id,
                  );

                  const projectReports = fieldServiceReports.filter(
                    (report) => report.projectId === project.id,
                  );

                  const projectClosures = jobClosures.filter(
                    (closure) => closure.projectId === project.id,
                  );

                  return (
                    <div
                      key={project.id}
                      className="rounded-xl border border-gray-200 p-5 dark:border-gray-800"
                    >
                      {/* Project */}
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <p className="text-xs font-medium text-brand-500">
                            {project.reference}
                          </p>

                          <h3 className="mt-1 font-semibold text-gray-800 dark:text-white">
                            {project.title}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {project.serviceCategory}
                          </p>
                        </div>

                        <Badge className={getStatusStyle(project.status)}>
                          {project.status}
                        </Badge>
                      </div>

                      <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                        {project.description}
                      </p>

                      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                        {/* Work orders */}
                        <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                            Work Orders
                          </p>

                          {projectWorkOrders.length > 0 ? (
                            <div className="mt-3 space-y-3">
                              {projectWorkOrders.map((order) => (
                                <div key={order.id}>
                                  <p className="font-medium text-gray-800 dark:text-white">
                                    {order.id}
                                  </p>

                                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    {order.projectTitle}
                                  </p>

                                  <div className="mt-2 flex flex-wrap gap-2">
                                    <Badge className={getStatusStyle(order.status)}>
                                      {order.status}
                                    </Badge>

                                    <Badge className="bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300">
                                      Illustrative demo
                                    </Badge>
                                  </div>

                                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                    Assignment: {order.assignedTo}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="mt-3 text-sm text-gray-500">
                              No work order linked.
                            </p>
                          )}
                        </div>

                        {/* Field service reports */}
                        <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                            Field Service Reports
                          </p>

                          {projectReports.length > 0 ? (
                            <div className="mt-3 space-y-4">
                              {projectReports.map((report) => (
                                <div key={report.id}>
                                  <p className="font-medium text-gray-800 dark:text-white">
                                    {report.id}
                                  </p>

                                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    {report.sourceDocument}
                                  </p>

                                  <Badge className={`mt-2 ${getStatusStyle(report.status)}`}>
                                    {report.status}
                                  </Badge>

                                  <p className="mt-2 text-xs leading-5 text-gray-600 dark:text-gray-300">
                                    {report.findings}
                                  </p>

                                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                    Service date: {report.serviceDate}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="mt-3 text-sm text-gray-500">
                              No field service report linked.
                            </p>
                          )}
                        </div>

                        {/* Job closure */}
                        <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                            Job Closure
                          </p>

                          {projectClosures.length > 0 ? (
                            <div className="mt-3 space-y-4">
                              {projectClosures.map((closure) => (
                                <div key={closure.id}>
                                  <p className="font-medium text-gray-800 dark:text-white">
                                    {closure.id}
                                  </p>

                                  <Badge className={`mt-2 ${getStatusStyle(closure.closureStatus)}`}>
                                    {closure.closureStatus}
                                  </Badge>

                                  <p className="mt-2 text-xs leading-5 text-gray-600 dark:text-gray-300">
                                    {closure.workSummary}
                                  </p>

                                  <div className="mt-3 space-y-1 text-xs text-gray-500 dark:text-gray-400">
                                    <p>
                                      Completion date: {closure.completionDate}
                                    </p>
                                    <p>
                                      Total cost: {closure.totalCost}
                                    </p>
                                    <p>
                                      Source: {closure.sourceDocument}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="mt-3 text-sm text-gray-500">
                              No job closure record linked.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-lg bg-gray-50 p-8 text-center dark:bg-white/[0.03]">
                <p className="font-medium text-gray-800 dark:text-white">
                  No service history available
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  No service projects are currently associated with this asset.
                </p>
              </div>
            )}
          </div>

          {/* Data note */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/5">
            <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
              Demo data information
            </p>

            <p className="mt-1 text-sm leading-6 text-amber-700 dark:text-amber-200/80">
              Work orders are illustrative records generated from project
              data. Field service reports and technical closure records
              reference the available source documents. Dates, engineer
              details, measurements and costs are not shown as verified
              values when they have not been provided.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
