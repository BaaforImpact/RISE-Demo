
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

export default function Clients() {
  const [search, setSearch] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);

  const filteredClients = useMemo(() => {
    const query = search.trim().toLowerCase();

    return clients.filter((client) =>
      [client.id, client.name].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [search]);

  const selectedClient = clients.find(
    (client) => client.id === selectedClientId,
  );

  const clientSites = sites.filter(
    (site) => site.clientId === selectedClientId,
  );

  const clientAssets = assets.filter(
    (asset) => asset.clientId === selectedClientId,
  );

  const clientProjects = projects.filter(
    (project) => project.clientId === selectedClientId,
  );

  const getProjectStatusStyle = (status: string) => {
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Clients
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage client organisations and view their associated sites,
            equipment and service projects.
          </p>
        </div>

        <Button onClick={() => setIsAddClientOpen(true)}>
          Add Client
        </Button>
      </div>

      {/* Add Client Modal - Visual Demo Only */}
      <Dialog open={isAddClientOpen} onOpenChange={setIsAddClientOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Client</DialogTitle>
            <DialogDescription>
              Enter the organisation details to register a new R.I.S.E. client.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Organisation Name
                </label>
                <Input placeholder="Enter organisation name" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Client ID
                </label>
                <Input placeholder="Auto-generated" disabled />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Contact Person
                </label>
                <Input placeholder="Enter contact person name" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <Input type="email" placeholder="name@company.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Phone Number
                </label>
                <Input placeholder="Enter phone number" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Industry
                </label>
                <Input placeholder="e.g. Oil & Gas, Energy" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Organisation Address
              </label>
              <Input placeholder="Enter organisation address" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Additional Notes
              </label>
              <textarea
                rows={3}
                placeholder="Enter any additional information..."
                className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:text-white"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddClientOpen(false)}
            >
              Cancel
            </Button>
            <Button disabled>
              Save Client
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Clients
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            {clients.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Registered Sites
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            {sites.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Registered Equipment
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            {assets.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Recorded Projects
          </p>
          <p className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
            {projects.length}
          </p>
        </div>
      </div>

      {/* Client Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Client Directory
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Select a client to view its operational records.
            </p>
          </div>

          <Input
            placeholder="Search clients..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:max-w-xs"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Client ID</th>
                <th className="px-5 py-4 font-medium">Organisation</th>
                <th className="px-5 py-4 font-medium">Sites</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Projects</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredClients.map((client) => {
                const siteCount = sites.filter(
                  (site) => site.clientId === client.id,
                ).length;

                const assetCount = assets.filter(
                  (asset) => asset.clientId === client.id,
                ).length;

                const projectCount = projects.filter(
                  (project) => project.clientId === client.id,
                ).length;

                return (
                  <tr key={client.id}>
                    <td className="px-5 py-4 font-medium text-brand-500">
                      {client.id}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-800 dark:text-white">
                      {client.name}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {siteCount}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {assetCount}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {projectCount}
                    </td>

                    <td className="px-5 py-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSelectedClientId(
                            selectedClientId === client.id ? null : client.id,
                          )
                        }
                      >
                        {selectedClientId === client.id ? "Close" : "View"}
                      </Button>
                    </td>
                  </tr>
                );
              })}

              {filteredClients.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No clients match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredClients.length} of {clients.length} clients
          </p>
        </div>
      </div>

      {/* Selected Client Details */}
      {selectedClient && (
        <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Client Details · {selectedClient.id}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
              {selectedClient.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Associated Sites
              </p>
              <p className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
                {clientSites.length}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Equipment
              </p>
              <p className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
                {clientAssets.length}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Projects
              </p>
              <p className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
                {clientProjects.length}
              </p>
            </div>
          </div>

          {/* Sites */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-800 dark:text-white">
              Associated Sites
            </h3>

            {clientSites.length > 0 ? (
              <div className="space-y-2">
                {clientSites.map((site) => (
                  <div
                    key={site.id}
                    className="flex flex-col justify-between gap-1 rounded-lg border border-gray-200 p-3 dark:border-gray-800 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">
                        {site.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {site.location}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500">{site.id}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No sites recorded for this client.
              </p>
            )}
          </div>

          {/* Equipment */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-800 dark:text-white">
              Registered Equipment
            </h3>

            {clientAssets.length > 0 ? (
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
                    {clientAssets.map((asset) => (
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
                No equipment recorded for this client.
              </p>
            )}
          </div>

          {/* Projects */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-800 dark:text-white">
              Project History
            </h3>

            {clientProjects.length > 0 ? (
              <div className="space-y-2">
                {clientProjects.map((project) => (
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

                    <Badge className={getProjectStatusStyle(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No projects recorded for this client.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
