
"use client";

import { useState, useSyncExternalStore } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { BoxIcon } from "@/icons";

import MetricCard from "../dashboard/ecommerce/metrics/metric-card";
import {
  getFieldServiceReports,
  subscribeFieldServiceReports,
} from "../shared/workflow-store";
import type { FieldServiceReport } from "../field-service/data";
import type {
  ClosureStatus,
  JobClosure as JobClosureRecord,
} from "./data";

const statusStyles: Record<ClosureStatus, string> = {
  "Technical Record":
    "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  "Awaiting Review":
    "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  Closed:
    "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
};

const columns = [
  "Closure ID",
  "Project / Client",
  "Equipment",
  "Work Order",
  "Completion Date",
  "Total Cost",
  "Status",
  "Action",
];

const detailFields = [
  ["Project Reference", "projectReference"],
  ["Work Order", "workOrderId"],
  ["Equipment", "equipment"],
  ["Model", "model"],
  ["Serial Number", "serialNumber"],
  ["Site", "location"],
  ["Engineer", "engineer"],
  ["Completion Date", "completionDate"],
] as const;

const completionSections = [
  ["Work Completion Summary", "workSummary"],
  ["Testing and Commissioning", "testingSummary"],
  ["Recommendations and Outstanding Issues", "recommendations"],
  ["Handover Notes", "closureNotes"],
] as const;

const costFields = [
  ["Labour Hours", "labourHours"],
  ["Hourly Rate", "hourlyRate"],
  ["Labour Cost", "labourCost"],
  ["Parts and Materials", "partsCost"],
  ["Additional Costs", "additionalCost"],
] as const;

const NOT_PROVIDED = "Not provided";

const parseAmount = (value?: string): number | null => {
  if (!value || value === NOT_PROVIDED) return null;

  const parsed = Number(value.replace(/[^0-9.-]/g, ""));

  return Number.isFinite(parsed) ? parsed : null;
};

const formatPKR = (amount: number) =>
  `PKR ${amount.toLocaleString("en-PK")}`;

const createJobClosure = (
  report: FieldServiceReport,
): JobClosureRecord => {
  const costing = report.costing;

  const hours = parseAmount(costing?.labourHours);
  const rate = parseAmount(costing?.hourlyRate);
  const parts = parseAmount(costing?.partsCost);
  const additional = parseAmount(costing?.additionalCost);

  const labourCost =
    hours !== null && rate !== null
      ? hours * rate
      : null;

  const totalCost =
    labourCost !== null && parts !== null && additional !== null
      ? labourCost + parts + additional
      : null;

  const closureStatus: ClosureStatus =
    report.status === "Source Report"
      ? "Technical Record"
      : "Awaiting Review";

  return {
    id: report.id.startsWith("FSR-DEMO-")
      ? report.id.replace("FSR-", "JC-")
      : `JC-${report.id}`,

    workOrderId: report.workOrderId,
    projectId: report.projectId,
    projectReference: report.projectReference,
    projectTitle: report.projectTitle,
    client: report.client,

    equipment: report.equipment,
    equipmentId: report.equipmentId,
    model: report.model,
    serialNumber: report.serialNumber,
    location: report.location,

    assetId: report.assetId,
    clientId: report.clientId,
    siteId: report.siteId,

    engineer: report.engineer,
    completionDate: report.serviceDate,

    labourHours:
      costing?.labourHours || report.hoursWorked || NOT_PROVIDED,
    hourlyRate: costing?.hourlyRate || NOT_PROVIDED,
    labourCost:
      labourCost !== null ? formatPKR(labourCost) : NOT_PROVIDED,
    partsCost: costing?.partsCost || NOT_PROVIDED,
    additionalCost: costing?.additionalCost || NOT_PROVIDED,
    totalCost:
      totalCost !== null ? formatPKR(totalCost) : NOT_PROVIDED,

    closureStatus,

    workSummary: report.workPerformed,
    closureNotes: report.handoverNotes,
    testingSummary: report.testingCommissioning,
    recommendations: report.recommendations,

    sourceDocument: report.sourceDocument,
  };
};

const panelClassName =
  "rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]";
const subheadingClassName =
  "text-sm font-semibold text-gray-800 dark:text-white";
const mutedClassName = "text-sm text-gray-500 dark:text-gray-400";
const captionClassName = "text-xs text-gray-500 dark:text-gray-400";
const strongClassName = "font-medium text-gray-800 dark:text-white";
const cellClassName = "px-5 py-4 text-gray-600 dark:text-gray-300";
const dividerClassName = "border-t border-gray-200 dark:border-gray-800";

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className={`font-medium ${captionClassName}`}>{label}</p>
      <p className="mt-1 text-sm text-gray-800 dark:text-white">
        {value || NOT_PROVIDED}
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
      <h3 className={subheadingClassName}>{title}</h3>
      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600 dark:text-gray-300">
        {value || NOT_PROVIDED}
      </p>
    </div>
  );
}

function JobDetails({ job }: { job: JobClosureRecord }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-lg bg-gray-50 p-4 dark:bg-white/[0.04]">
        <div>
          <p className={captionClassName}>Closure Reference</p>
          <p className="mt-1 font-semibold text-gray-800 dark:text-white">
            {job.id}
          </p>
          <p className={`mt-2 text-sm ${strongClassName}`}>
            {job.projectTitle}
          </p>
          <p className={`mt-1 ${captionClassName}`}>{job.client}</p>
        </div>

        <Badge className={statusStyles[job.closureStatus]}>
          {job.closureStatus}
        </Badge>
      </div>

      <div className="space-y-3">
        <h3 className={subheadingClassName}>
          Project and Equipment Information
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {detailFields.map(([label, field]) => (
            <DetailItem
              key={field}
              label={label}
              value={job[field]}
            />
          ))}
        </div>
      </div>

      <div className={dividerClassName} />

      <div className="space-y-5">
        <h3 className={subheadingClassName}>Technical Completion</h3>

        {completionSections.map(([title, field]) => (
          <DetailSection
            key={field}
            title={title}
            value={job[field]}
          />
        ))}
      </div>

      <div className={dividerClassName} />

      <div className="space-y-4">
        <h3 className={subheadingClassName}>Commercial Costing</h3>

        <div className="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800">
          {costFields.map(([label, field]) => (
            <div
              key={field}
              className="flex justify-between gap-3 text-sm"
            >
              <span className="text-gray-500 dark:text-gray-400">
                {label}
              </span>
              <span className={strongClassName}>{job[field]}</span>
            </div>
          ))}

          <div
            className={`flex justify-between gap-3 pt-3 font-semibold text-gray-800 dark:text-white ${dividerClassName}`}
          >
            <span>Total Job Cost</span>
            <span>{job.totalCost}</span>
          </div>
        </div>
      </div>

      <div className={dividerClassName} />

      <DetailSection
        title="Source Document"
        value={job.sourceDocument}
      />

      <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
        This is a technical record derived from a supplied project report.
        Its status does not establish formal commercial approval or final
        contractual closure.
      </p>
    </div>
  );
}

export default function JobClosure() {
  const fieldServiceReports = useSyncExternalStore(
    subscribeFieldServiceReports,
    getFieldServiceReports,
    getFieldServiceReports,
  );

  const jobs = fieldServiceReports.map(createJobClosure);

  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] =
    useState<JobClosureRecord | null>(null);

  const query = search.trim().toLowerCase();

  const filteredJobs = jobs.filter((job) =>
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

  const countByStatus = (status: ClosureStatus) =>
    jobs.filter((job) => job.closureStatus === status).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          Job Closure & Costing
        </h1>
        <p className={`mt-1 ${mutedClassName}`}>
          Review technical completion, commissioning, handover and
          commercial cost information.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <MetricCard
          icon={<BoxIcon />}
          title="Total Records"
          value={String(jobs.length)}
        />
        <MetricCard
          icon={<BoxIcon />}
          title="Technical Records"
          value={String(countByStatus("Technical Record"))}
        />
        <MetricCard
          icon={<BoxIcon />}
          title="Awaiting Review"
          value={String(countByStatus("Awaiting Review"))}
        />
        <MetricCard
          icon={<BoxIcon />}
          title="Closed Jobs"
          value={String(countByStatus("Closed"))}
        />
      </div>

      <div className={panelClassName}>
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Job Closure Register
            </h2>
            <p className={`mt-1 ${mutedClassName}`}>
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
                {columns.map((column) => (
                  <th key={column} className="px-5 py-4 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredJobs.map((job) => (
                <tr key={job.id}>
                  <td className="px-5 py-4 font-medium text-brand-500">
                    {job.id}
                  </td>

                  <td className="max-w-xs px-5 py-4">
                    <p className={strongClassName}>{job.projectTitle}</p>
                    <p className={`mt-1 ${captionClassName}`}>
                      {job.client}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className={strongClassName}>{job.equipment}</p>
                    <p className={`mt-1 ${captionClassName}`}>
                      {job.model} · S/N: {job.serialNumber}
                    </p>
                  </td>

                  <td className={cellClassName}>{job.workOrderId}</td>
                  <td className={cellClassName}>{job.completionDate}</td>
                  <td className={cellClassName}>{job.totalCost}</td>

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
                    colSpan={columns.length}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No job closure records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className={`px-5 py-4 ${mutedClassName} ${dividerClassName}`}>
          Showing {filteredJobs.length} of {jobs.length} records
        </p>
      </div>

      <Dialog
        open={!!selectedJob}
        onOpenChange={(open) => !open && setSelectedJob(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Job Closure Details</DialogTitle>
            <DialogDescription>
              Review project completion, technical handover and commercial
              information.
            </DialogDescription>
          </DialogHeader>

          {selectedJob && <JobDetails job={selectedJob} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
