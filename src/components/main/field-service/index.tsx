"use client";

import { useMemo, useState, type FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  fieldServiceReports,
  type FieldServiceReport,
} from "./data";

const statusStyles = {
  Draft: "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  Submitted: "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
};

const conditionStyles = {
  Operational: "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
  "Needs Monitoring": "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  "Requires Repair": "bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400",
};

const emptyForm = {
  workOrderId: "WO-2026-001",
  engineer: "Ahmed Khan",
  serviceDate: "2026-12-26",
  findings: "",
  workPerformed: "",
  partsUsed: "",
  recommendations: "",
  equipmentCondition: "Operational" as FieldServiceReport["equipmentCondition"],
  hoursWorked: "1",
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

export default function FieldService() {
  const [reports, setReports] = useState(fieldServiceReports);
  const [selectedReport, setSelectedReport] =
    useState<FieldServiceReport | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);

  const filteredReports = useMemo(() => {
    const query = search.toLowerCase();

    return reports.filter((report) =>
      [
        report.id,
        report.workOrderId,
        report.equipment,
        report.equipmentId,
        report.engineer,
        report.location,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [reports, search]);

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newReport: FieldServiceReport = {
      id: `FSR-2026-${String(reports.length + 1).padStart(3, "0")}`,
      workOrderId: form.workOrderId,
      equipment: "Hydraulic Pump",
      equipmentId: "HP-042",
      location: "North Industrial Plant",
      engineer: form.engineer,
      serviceDate: new Date(form.serviceDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      findings: form.findings,
      workPerformed: form.workPerformed,
      partsUsed: form.partsUsed,
      recommendations: form.recommendations,
      equipmentCondition: form.equipmentCondition,
      hoursWorked: Number(form.hoursWorked),
      status: "Submitted",
    };

    setReports((previous) => [newReport, ...previous]);
    setForm(emptyForm);
    setIsCreating(false);
  };

  const draftCount = reports.filter((report) => report.status === "Draft").length;
  const submittedCount = reports.filter((report) => report.status === "Submitted").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Field Service Reports
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Record inspections, maintenance activities and equipment findings.
          </p>
        </div>

        <Button onClick={() => {
          setSelectedReport(null);
          setIsCreating(true);
        }}>
          Create Service Report
        </Button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Reports" value={reports.length} description="All service reports" />
        <MetricCard title="Submitted" value={submittedCount} description="Reports submitted by engineers" />
        <MetricCard title="Drafts" value={draftCount} description="Reports awaiting submission" />
        <MetricCard
          title="Repair Required"
          value={reports.filter((report) => report.equipmentCondition === "Requires Repair").length}
          description="Equipment requiring further work"
        />
      </div>

      {/* Reports Table */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Service Reports
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Review field inspection and maintenance records.
            </p>
          </div>

          <Input
            placeholder="Search reports..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Report ID</th>
                <th className="px-5 py-4 font-medium">Work Order</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Engineer</th>
                <th className="px-5 py-4 font-medium">Condition</th>
                <th className="px-5 py-4 font-medium">Hours</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td className="px-5 py-4 font-medium text-brand-500">
                    {report.id}
                  </td>
                  <td className="px-5 py-4 text-gray-700 dark:text-gray-300">
                    {report.workOrderId}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {report.equipment}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {report.equipmentId}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {report.engineer}
                  </td>
                  <td className="px-5 py-4">
                    <Badge className={conditionStyles[report.equipmentCondition]}>
                      {report.equipmentCondition}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                    {report.hoursWorked} hrs
                  </td>
                  <td className="px-5 py-4">
                    <Badge className={statusStyles[report.status]}>
                      {report.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedReport(report);
                        setIsCreating(false);
                      }}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-gray-500">
                    No service reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Report Form */}
      {isCreating && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                New Field Service Report
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Record the work completed during the site visit.
              </p>
            </div>
            <Button variant="outline" onClick={() => setIsCreating(false)}>
              Cancel
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Work Order
                </label>
                <select
                  value={form.workOrderId}
                  onChange={(event) => updateField("workOrderId", event.target.value)}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm dark:border-gray-700 dark:text-white"
                >
                  <option value="WO-2026-001">WO-2026-001 — Hydraulic Pump</option>
                  <option value="WO-2026-002">WO-2026-002 — Air Compressor</option>
                  <option value="WO-2026-004">WO-2026-004 — Generator</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Engineer
                </label>
                <select
                  value={form.engineer}
                  onChange={(event) => updateField("engineer", event.target.value)}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm dark:border-gray-700 dark:text-white"
                >
                  <option>Ahmed Khan</option>
                  <option>Usman Ali</option>
                  <option>Hassan Raza</option>
                  <option>Bilal Ahmed</option>
                  <option>Ali Hussain</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Service Date
                </label>
                <Input
                  type="date"
                  value={form.serviceDate}
                  onChange={(event) => updateField("serviceDate", event.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Hours Worked
                </label>
                <Input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={form.hoursWorked}
                  onChange={(event) => updateField("hoursWorked", event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Inspection Findings
              </label>
              <Textarea
                rows={3}
                value={form.findings}
                onChange={(event) => updateField("findings", event.target.value)}
                placeholder="Describe the equipment condition and inspection findings..."
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Work Performed
              </label>
              <Textarea
                rows={3}
                value={form.workPerformed}
                onChange={(event) => updateField("workPerformed", event.target.value)}
                placeholder="Describe the maintenance or repair activities performed..."
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Parts Used
                </label>
                <Textarea
                  rows={3}
                  value={form.partsUsed}
                  onChange={(event) => updateField("partsUsed", event.target.value)}
                  placeholder="List parts and quantities..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Recommendations
                </label>
                <Textarea
                  rows={3}
                  value={form.recommendations}
                  onChange={(event) => updateField("recommendations", event.target.value)}
                  placeholder="Enter follow-up maintenance recommendations..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Equipment Condition
              </label>
              <select
                value={form.equipmentCondition}
                onChange={(event) => updateField("equipmentCondition", event.target.value)}
                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm dark:border-gray-700 dark:text-white sm:max-w-sm"
              >
                <option value="Operational">Operational</option>
                <option value="Needs Monitoring">Needs Monitoring</option>
                <option value="Requires Repair">Requires Repair</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
              <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Submit Report
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Report Details */}
      {selectedReport && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                Report Details — {selectedReport.id}
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {selectedReport.workOrderId} · {selectedReport.equipment}
              </p>
            </div>
            <Button variant="outline" onClick={() => setSelectedReport(null)}>
              Close
            </Button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              ["Engineer", selectedReport.engineer],
              ["Location", selectedReport.location],
              ["Service Date", selectedReport.serviceDate],
              ["Hours Worked", `${selectedReport.hoursWorked} hours`],
              ["Equipment Condition", selectedReport.equipmentCondition],
              ["Parts Used", selectedReport.partsUsed || "None recorded"],
              ["Inspection Findings", selectedReport.findings],
              ["Work Performed", selectedReport.workPerformed],
              ["Recommendations", selectedReport.recommendations || "None recorded"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {label}
                </p>
                <p className="mt-1 text-sm text-gray-800 dark:text-white">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
