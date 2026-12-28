"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  assets,
  clients,
  projects,
  sites,
} from "../shared/rise-data";

export default function Equipment() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const categories = [...new Set(assets.map((asset) => asset.category))];

  const filteredAssets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return assets.filter((asset) => {
      const client = clients.find((item) => item.id === asset.clientId);
      const site = sites.find((item) => item.id === asset.siteId);

      const matchesSearch = [
        asset.id,
        asset.name,
        asset.model,
        asset.serialNumber,
        asset.category,
        client?.name ?? "",
        site?.name ?? "",
      ].some((value) => value.toLowerCase().includes(query));

      return (
        matchesSearch &&
        (categoryFilter === "All" || asset.category === categoryFilter)
      );
    });
  }, [search, categoryFilter]);

  const selectedAsset = assets.find(
    (asset) => asset.id === selectedAssetId,
  );

  const selectedClient = clients.find(
    (client) => client.id === selectedAsset?.clientId,
  );

  const selectedSite = sites.find(
    (site) => site.id === selectedAsset?.siteId,
  );

  const assetProjects = projects.filter(
    (project) =>
      selectedAsset && project.assetIds.includes(selectedAsset.id),
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-400";
      case "In Progress":
        return "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400";
      case "Pending":
        return "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Equipment Register
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Central register of client equipment, asset details and service history references.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Equipment", value: assets.length },
          {
            label: "Gas Engines",
            value: assets.filter((asset) => asset.category === "Gas Engine").length,
          },
          {
            label: "Compressors",
            value: assets.filter((asset) =>
              asset.category.toLowerCase().includes("compressor"),
            ).length,
          },
          {
            label: "Storage & Transfer",
            value: assets.filter((asset) =>
              ["Storage System", "Oil Transfer System"].includes(asset.category),
            ).length,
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

      {/* Equipment Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Registered Assets
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Search and inspect equipment registered across client sites.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Search equipment..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full sm:w-64"
            />

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-11 rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 dark:border-gray-700 dark:text-white"
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Asset ID</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Model</th>
                <th className="px-5 py-4 font-medium">Serial Number</th>
                <th className="px-5 py-4 font-medium">Client</th>
                <th className="px-5 py-4 font-medium">Site</th>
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

                return (
                  <tr key={asset.id}>
                    <td className="px-5 py-4 font-medium text-brand-500">
                      {asset.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800 dark:text-white">
                        {asset.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {asset.category}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {asset.model}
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

                    <td className="px-5 py-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSelectedAssetId(
                            selectedAssetId === asset.id ? null : asset.id,
                          )
                        }
                      >
                        {selectedAssetId === asset.id ? "Close" : "View"}
                      </Button>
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

      {/* Asset Details */}
      {selectedAsset && (
        <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Equipment Details · {selectedAsset.id}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
              {selectedAsset.name} {selectedAsset.model}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {selectedAsset.category}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Model", value: selectedAsset.model },
              { label: "Serial Number", value: selectedAsset.serialNumber },
              { label: "Client", value: selectedClient?.name ?? "Not linked" },
              { label: "Site", value: selectedSite?.name ?? "Not linked" },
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

          <div>
            <h3 className="mb-3 font-semibold text-gray-800 dark:text-white">
              Associated Service Projects
            </h3>

            {assetProjects.length > 0 ? (
              <div className="space-y-2">
                {assetProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-gray-200 p-3 dark:border-gray-800 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">
                        {project.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {project.reference} · {project.serviceCategory}
                      </p>
                    </div>

                    <Badge className={getStatusStyle(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No service projects are linked to this equipment.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
