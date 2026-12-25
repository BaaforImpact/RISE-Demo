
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
  jobClosures,
  formatCurrency,
  calculateLabourCost,
  calculateTotalCost,
  type JobClosure,
} from "./data";

const statusStyles = {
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

export default function JobClosure() {
  const [jobs, setJobs] = useState(jobClosures);
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState<JobClosure | null>(null);
  const [closureNotes, setClosureNotes] = useState("");

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase();

    return jobs.filter((job) =>
      [
        job.id,
        job.workOrderId,
        job.equipment,
        job.equipmentId,
        job.location,
        job.engineer,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [jobs, search]);

  const pendingJobs = jobs.filter(
    (job) => job.closureStatus === "Awaiting Review",
  );

  const closedJobs = jobs.filter(
    (job) => job.closureStatus === "Closed",
  );

  const totalCost = jobs.reduce(
    (sum, job) => sum + calculateTotalCost(job),
    0,
  );

  const pendingCost = pendingJobs.reduce(
    (sum, job) => sum + calculateTotalCost(job),
    0,
  );

  const handleCloseJob = () => {
    if (!selectedJob) return;

    setJobs((previous) =>
      previous.map((job) =>
        job.id === selectedJob.id
          ? {
              ...job,
              closureStatus: "Closed",
              closureNotes: closureNotes.trim() || job.closureNotes,
            }
          : job,
      ),
    );

    setSelectedJob(null);
    setClosureNotes("");
  };

  const openClosureDialog = (job: JobClosure) => {
    setSelectedJob(job);
    setClosureNotes(job.closureNotes);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Job Closure & Costing
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Review completed maintenance jobs, verify costs and finalize work order closure.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Jobs"
          value={String(jobs.length)}
          description="Jobs in the closure register"
        />
        <MetricCard
          title="Awaiting Closure"
          value={String(pendingJobs.length)}
          description="Jobs requiring supervisor review"
        />
        <MetricCard
          title="Closed Jobs"
          value={String(closedJobs.length)}
          description="Successfully finalized jobs"
        />
        <MetricCard
          title="Total Job Cost"
          value={formatCurrency(totalCost)}
          description="Combined cost of registered jobs"
        />
      </div>

      {/* Pending Review Summary */}
      <div className="rounded-xl border border-warning-200 bg-warning-50/50 p-5 dark:border-warning-500/20 dark:bg-warning-500/[0.04]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-gray-800 dark:text-white">
              Pending Closure Review
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {pendingJobs.length} jobs are waiting for final approval.
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Pending job costs
            </p>
            <p className="mt-1 text-xl font-semibold text-gray-800 dark:text-white">
              {formatCurrency(pendingCost)}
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
              Review job completion and associated costs.
            </p>
          </div>

          <Input
            placeholder="Search jobs..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Closure ID</th>
                <th className="px-5 py-4 font-medium">Work Order</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Engineer</th>
                <th className="px-5 py-4 font-medium">Labour Hours</th>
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

                  <td className="px-5 py-4 text-gray-700 dark:text-gray-300">
                    {job.workOrderId}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {job.equipment}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {job.equipmentId}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {job.engineer}
                  </td>

                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {job.labourHours} hrs
                  </td>

                  <td className="px-5 py-4 font-medium text-gray-800 dark:text-white">
                    {formatCurrency(calculateTotalCost(job))}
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
                      onClick={() => openClosureDialog(job)}
                    >
                      {job.closureStatus === "Closed" ? "View" : "Review"}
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
            Showing {filteredJobs.length} of {jobs.length} jobs
          </p>
        </div>
      </div>

      {/* Cost Review and Closure Dialog */}
      <Dialog
        open={!!selectedJob}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedJob(null);
            setClosureNotes("");
          }
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Job Closure Review</DialogTitle>
            <DialogDescription>
              Review the maintenance work and verify the final job costs.
            </DialogDescription>
          </DialogHeader>

          {selectedJob && (
            <div className="space-y-5">
              {/* Job Information */}
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.04]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      {selectedJob.workOrderId}
                    </p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {selectedJob.equipment} ({selectedJob.equipmentId})
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {selectedJob.location}
                    </p>
                  </div>
                  <Badge className={statusStyles[selectedJob.closureStatus]}>
                    {selectedJob.closureStatus}
                  </Badge>
                </div>
              </div>

              {/* Work Summary */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                  Work Completion Summary
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {selectedJob.workSummary}
                </p>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Engineer: {selectedJob.engineer} · Completed: {selectedJob.completionDate}
                </p>
              </div>

              {/* Cost Breakdown */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">
                  Cost Breakdown
                </h3>

                <div className="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      Labour ({selectedJob.labourHours} hrs × {formatCurrency(selectedJob.hourlyRate)})
                    </span>
                    <span className="font-medium text-gray-800 dark:text-white">
                      {formatCurrency(calculateLabourCost(selectedJob))}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      Parts & Materials
                    </span>
                    <span className="font-medium text-gray-800 dark:text-white">
                      {formatCurrency(selectedJob.partsCost)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      Additional Costs
                    </span>
                    <span className="font-medium text-gray-800 dark:text-white">
                      {formatCurrency(selectedJob.additionalCost)}
                    </span>
                  </div>

                  <div className="border-t border-gray-200 pt-3 dark:border-gray-800">
                    <div className="flex justify-between gap-3">
                      <span className="font-semibold text-gray-800 dark:text-white">
                        Total Job Cost
                      </span>
                      <span className="text-lg font-semibold text-brand-500">
                        {formatCurrency(calculateTotalCost(selectedJob))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Closure Notes */}
              <div className="space-y-2">
                <label
                  htmlFor="closureNotes"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Closure Notes
                </label>
                <textarea
                  id="closureNotes"
                  rows={3}
                  value={closureNotes}
                  onChange={(event) => setClosureNotes(event.target.value)}
                  disabled={selectedJob.closureStatus === "Closed"}
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm text-gray-800 outline-none focus:border-brand-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedJob(null);
                setClosureNotes("");
              }}
            >
              Close
            </Button>

            {selectedJob?.closureStatus === "Awaiting Review" && (
              <Button onClick={handleCloseJob}>
                Approve & Close Job
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
