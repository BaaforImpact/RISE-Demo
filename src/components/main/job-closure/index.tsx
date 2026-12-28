"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  jobClosures,
  type JobClosure,
  type ClosureStatus,
} from "./data";

const statusStyles: Record<ClosureStatus, string> = {
  "Technical Record":
    "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  "Awaiting Review":
    "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  Closed:
    "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
};

function MetricCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {title}
      </p>

      <h3 className="mt-2 text-2xl font-semibold text-gray-800 dark:text-white">
        {value}
      </h3>

      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
        {label}
      </p>

      <p className="mt-1 text-sm text-gray-800 dark:text-white">
        {value || "Not provided"}
      </p>
    </div>
  );
}

function DetailSection({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
        {title}
      </h3>

      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600 dark:text-gray-300">
        {value || "Not provided"}
      </p>
    </div>
  );
}

export default function JobClosure() {
  const [jobs] = useState(jobClosures);
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] =
    useState<JobClosure | null>(null);

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase();

    return jobs.filter((job) =>
      [
        job.id,
        job.workOrderId,
        job.projectReference,
        job.projectTitle,
        job.client,
        job.equipment,
        job.model,
        job.serialNumber,
        job.location,
        job.engineer,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [jobs, search]);

  const technicalRecords = jobs.filter(
    (job) => job.closureStatus === "Technical Record",
  );

  const awaitingReview = jobs.filter(
    (job) => job.closureStatus === "Awaiting Review",
  );

  const closedJobs = jobs.filter(
    (job) => job.closureStatus === "Closed",
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Job Closure & Costing
        </h1>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Review technical completion, commissioning, handover and
          commercial cost information.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Records"
          value={String(jobs.length)}
          description="Project-linked closure records"
        />

        <MetricCard
          title="Technical Records"
          value={String(technicalRecords.length)}
          description="Based on supplied field service reports"
        />

        <MetricCard
          title="Awaiting Review"
          value={String(awaitingReview.length)}
          description="Records requiring closure review"
        />

        <MetricCard
          title="Closed Jobs"
          value={String(closedJobs.length)}
          description="Jobs marked closed in the system"
        />
      </div>

      {/* Commercial Information Notice */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 text-gray-500">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 dark:text-white">
              Commercial costing information unavailable
            </h2>

            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              The supplied R.I.S.E. documents contain technical project
              information but do not establish labour rates, material
              prices, additional expenses or commercial approval rules.
              Financial values are therefore not displayed as estimates.
            </p>
          </div>
        </div>
      </div>

      {/* Closure Register */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Job Closure Register
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Technical records linked to documented projects and reports.
            </p>
          </div>

          <Input
            placeholder="Search projects, clients or equipment..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:w-72"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Closure ID</th>
                <th className="px-5 py-4 font-medium">Project / Client</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Work Order</th>
                <th className="px-5 py-4 font-medium">Completion Date</th>
                <th className="px-5 py-4 font-medium">Total Cost</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredJobs.map((job) => (
                <tr key={job.id}>
                  <td className="px-5 py-4 font-medium text-brand-500">
                    {job.id}
                  </td>

                  <td className="max-w-xs px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {job.projectTitle}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {job.client}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {job.equipment}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {job.model} · S/N: {job.serialNumber}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {job.workOrderId}
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {job.completionDate}
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    Not provided
                  </td>

                  <td className="px-5 py-4">
                    <Badge className={statusStyles[job.closureStatus]}>
                      {job.closureStatus}
                    </Badge>
                  </td>

                  <td className="px-5 py-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedJob(job)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}

              {filteredJobs.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No job closure records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredJobs.length} of {jobs.length} records
          </p>
        </div>
      </div>

      {/* Job Closure Details */}
      <Dialog
        open={!!selectedJob}
        onOpenChange={(open) => {
          if (!open) setSelectedJob(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Job Closure Details</DialogTitle>

            <DialogDescription>
              Review project completion, technical handover and
              commercial information.
            </DialogDescription>
          </DialogHeader>

          {selectedJob && (
            <div className="space-y-6">
              {/* Project Information */}
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.04]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Closure Reference
                    </p>

                    <p className="mt-1 font-semibold text-gray-800 dark:text-white">
                      {selectedJob.id}
                    </p>

                    <p className="mt-2 text-sm font-medium text-gray-800 dark:text-white">
                      {selectedJob.projectTitle}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {selectedJob.client}
                    </p>
                  </div>

                  <Badge className={statusStyles[selectedJob.closureStatus]}>
                    {selectedJob.closureStatus}
                  </Badge>
                </div>
              </div>

              {/* Project and Equipment Details */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                  Project and Equipment Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <DetailItem
                    label="Project Reference"
                    value={selectedJob.projectReference}
                  />

                  <DetailItem
                    label="Work Order"
                    value={selectedJob.workOrderId}
                  />

                  <DetailItem
                    label="Equipment"
                    value={selectedJob.equipment}
                  />

                  <DetailItem
                    label="Model"
                    value={selectedJob.model}
                  />

                  <DetailItem
                    label="Serial Number"
                    value={selectedJob.serialNumber}
                  />

                  <DetailItem
                    label="Site"
                    value={selectedJob.location}
                  />

                  <DetailItem
                    label="Engineer"
                    value={selectedJob.engineer}
                  />

                  <DetailItem
                    label="Completion Date"
                    value={selectedJob.completionDate}
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-800" />

              {/* Technical Completion */}
              <div className="space-y-5">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                  Technical Completion
                </h3>

                <DetailSection
                  title="Work Completion Summary"
                  value={selectedJob.workSummary}
                />

                <DetailSection
                  title="Testing and Commissioning"
                  value={selectedJob.testingSummary}
                />

                <DetailSection
                  title="Recommendations and Outstanding Issues"
                  value={selectedJob.recommendations}
                />

                <DetailSection
                  title="Handover Notes"
                  value={selectedJob.closureNotes}
                />
              </div>

              <div className="border-t border-gray-200 dark:border-gray-800" />

              {/* Commercial Costing */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                  Commercial Costing
                </h3>

                <div className="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800">
                  {[
                    ["Labour Hours", selectedJob.labourHours],
                    ["Hourly Rate", selectedJob.hourlyRate],
                    ["Labour Cost", selectedJob.labourCost],
                    ["Parts and Materials", selectedJob.partsCost],
                    ["Additional Costs", selectedJob.additionalCost],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-gray-500 dark:text-gray-400">
                        {label}
                      </span>

                      <span className="font-medium text-gray-800 dark:text-white">
                        {value}
                      </span>
                    </div>
                  ))}

                  <div className="border-t border-gray-200 pt-3 dark:border-gray-800">
                    <div className="flex justify-between gap-3">
                      <span className="font-semibold text-gray-800 dark:text-white">
                        Total Job Cost
                      </span>

                      <span className="font-semibold text-gray-800 dark:text-white">
                        {selectedJob.totalCost}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-800" />

              <DetailSection
                title="Source Document"
                value={selectedJob.sourceDocument}
              />

              <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
                This is a technical record derived from a supplied project
                report. Its status does not establish formal commercial
                approval or final contractual closure.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
