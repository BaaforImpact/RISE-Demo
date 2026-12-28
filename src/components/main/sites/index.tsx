
"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  assets,
  clients,
  projects,
  sites,
} from "../shared/rise-data";

export default function Sites() {
  const [search, setSearch] = useState("");
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [isAddSiteOpen, setIsAddSiteOpen] = useState(false);

  const filteredSites = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sites.filter((site) => {
      const client = clients.find((item) => item.id === site.clientId);

      return [
        site.id,
        site.name,
        site.location,
        client?.name ?? "",
      ].some((value) => value.toLowerCase().includes(query));
    });
  }, [search]);

  const selectedSite = sites.find((site) => site.id === selectedSiteId);

  const selectedClient = clients.find(
    (client) => client.id === selectedSite?.clientId,
  );

  const siteAssets = assets.filter(
    (asset) => asset.siteId === selectedSiteId,
  );

  const siteProjects = projects.filter(
    (project) => project.siteId === selectedSiteId,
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
          Sites
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          View client facilities, registered equipment and associated service projects.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Sites", value: sites.length },
          {
            label: "Clients with Sites",
            value: new Set(sites.map((site) => site.clientId)).size,
          },
          { label: "Registered Equipment", value: assets.length },
          { label: "Associated Projects", value: projects.length },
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

      {/* Sites Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Site Register
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Sites registered under RISE client organisations.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input
              placeholder="Search sites or clients..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full sm:max-w-xs"
            />

            <Button onClick={() => setIsAddSiteOpen(true)}>
              Add Site
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Site ID</th>
                <th className="px-5 py-4 font-medium">Site / Facility</th>
                <th className="px-5 py-4 font-medium">Client</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Projects</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredSites.map((site) => {
                const client = clients.find(
                  (item) => item.id === site.clientId,
                );

                const equipmentCount = assets.filter(
                  (asset) => asset.siteId === site.id,
                ).length;

                const projectCount = projects.filter(
                  (project) => project.siteId === site.id,
                ).length;

                return (
                  <tr key={site.id}>
                    <td className="px-5 py-4 font-medium text-brand-500">
                      {site.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800 dark:text-white">
                        {site.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {site.location}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {client?.name ?? "Not linked"}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {equipmentCount}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {projectCount}
                    </td>

                    <td className="px-5 py-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSelectedSiteId(
                            selectedSiteId === site.id ? null : site.id,
                          )
                        }
                      >
                        {selectedSiteId === site.id ? "Close" : "View"}
                      </Button>
                    </td>
                  </tr>
                );
              })}

              {filteredSites.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No sites match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredSites.length} of {sites.length} sites
          </p>
        </div>
      </div>

      {/* Selected Site Details */}
      {selectedSite && (
        <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Site Details · {selectedSite.id}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
              {selectedSite.name}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {selectedClient?.name} · {selectedSite.location}
            </p>
          </div>

          {/* Site Metrics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Equipment", value: siteAssets.length },
              { label: "Projects", value: siteProjects.length },
              {
                label: "Completed Projects",
                value: siteProjects.filter(
                  (project) => project.status === "Completed",
                ).length,
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]"
              >
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {metric.label}
                </p>
                <p className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Equipment */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-800 dark:text-white">
              Registered Equipment
            </h3>

            {siteAssets.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-white/[0.02]">
                    <tr className="text-xs text-gray-500 dark:text-gray-400">
                      <th className="px-4 py-3 font-medium">Equipment</th>
                      <th className="px-4 py-3 font-medium">Model</th>
                      <th className="px-4 py-3 font-medium">Serial Number</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                    {siteAssets.map((asset) => (
                      <tr key={asset.id}>
                        <td className="px-4 py-3 font-medium text-gray-800 dark:text-white">
                          {asset.name}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                          {asset.model}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                          {asset.serialNumber}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                          {asset.category}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No equipment recorded for this site.
              </p>
            )}
          </div>

          {/* Projects */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-800 dark:text-white">
              Service Project History
            </h3>

            {siteProjects.length > 0 ? (
              <div className="space-y-2">
                {siteProjects.map((project) => (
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
                No projects recorded for this site.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Add Site Modal */}
      <Dialog open={isAddSiteOpen} onOpenChange={setIsAddSiteOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Site</DialogTitle>
            <DialogDescription>
              Register a client facility or operational location in the RISE system.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Site / Facility Name
              </label>
              <Input placeholder="e.g. CFEC Unit-C" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Site ID
              </label>
              <Input
                value="Generated automatically"
                disabled
                readOnly
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Client Organisation
              </label>
              <select
                defaultValue=""
                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              >
                <option value="" disabled>
                  Select a client
                </option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Location / Address
              </label>
              <Input placeholder="Enter site location or address" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Site Contact Person
              </label>
              <Input placeholder="Enter contact person's name" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Contact Number
              </label>
              <Input placeholder="Enter contact number" />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Site Description
              </label>
              <textarea
                rows={3}
                placeholder="Enter facility details or additional notes..."
                className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:text-white"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsAddSiteOpen(false)}
            >
              Cancel
            </Button>
            <Button type="button" disabled>
              Save Site
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
