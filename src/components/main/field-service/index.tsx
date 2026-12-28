"use client";

import { useMemo, useState, type FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  fieldServiceReports,
  type EquipmentCondition,
  type FieldServiceReport,
  type ReportStatus,
} from "./data";

import { workOrders } from "../work-orders/data";

const statusStyles: Record<ReportStatus, string> = {
  "Source Report":
    "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  Draft:
    "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  Submitted:
    "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
};

const conditionStyles: Record<EquipmentCondition, string> = {
  "Not assessed":
    "bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-400",
  Operational:
    "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
  "Needs Monitoring":
    "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
  "Requires Repair":
    "bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400",
};

const emptyForm = {
  workOrderId: workOrders[0]?.id ?? "",
  engineer: "",
  serviceDate: "",
  findings: "",
  workPerformed: "",
  measurements: "",
  materialsUsed: "",
  testingCommissioning: "",
  recommendations: "",
  handoverNotes: "",
  equipmentCondition: "Not assessed" as EquipmentCondition,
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

function ReportSection({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="space-y-1">
      <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
        {title}
      </h3>

      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600 dark:text-gray-300">
        {value || "Not recorded"}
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

  const selectedWorkOrder = workOrders.find(
    (order) => order.id === form.workOrderId,
  );

  const filteredReports = useMemo(() => {
    const query = search.toLowerCase();

    return reports.filter((report) =>
      [
        report.id,
        report.workOrderId,
        report.projectTitle,
        report.projectReference,
        report.client,
        report.equipment,
        report.model,
        report.serialNumber,
        report.engineer,
        report.location,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [reports, search]);

  const updateField = (
    field: keyof typeof emptyForm,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const closeForm = () => {
    setForm(emptyForm);
    setIsCreating(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedWorkOrder) return;

    const newReport: FieldServiceReport = {
      id: `FSR-DEMO-${String(reports.length + 1).padStart(3, "0")}`,

      workOrderId: selectedWorkOrder.id,
      projectId: selectedWorkOrder.projectId,
      projectReference: selectedWorkOrder.projectReference,
      projectTitle: selectedWorkOrder.projectTitle,
      client: selectedWorkOrder.client,

      equipment: selectedWorkOrder.equipment,
      equipmentId: selectedWorkOrder.equipmentId,
      model: selectedWorkOrder.model,
      serialNumber: selectedWorkOrder.serialNumber,
      location: selectedWorkOrder.location,

      engineer: form.engineer.trim() || "Not specified",
      serviceDate: form.serviceDate || "Not specified",

      findings: form.findings,
      workPerformed: form.workPerformed,
      measurements: form.measurements,
      materialsUsed: form.materialsUsed,
      testingCommissioning: form.testingCommissioning,
      recommendations: form.recommendations,
      handoverNotes: form.handoverNotes,

      equipmentCondition: form.equipmentCondition,
      hoursWorked: "Not provided",
      status: "Draft",
      sourceDocument: "Created in RISE demo",
    };

    setReports((previous) => [newReport, ...previous]);
    setSelectedReport(newReport);
    closeForm();
  };

  const sourceCount = reports.filter(
    (report) => report.status === "Source Report",
  ).length;

  const draftCount = reports.filter(
    (report) => report.status === "Draft",
  ).length;

  const submittedCount = reports.filter(
    (report) => report.status === "Submitted",
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Field Service Reports
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Document technical inspections, engineering work, testing and
            equipment handover.
          </p>
        </div>

        <Button
          onClick={() => {
            setSelectedReport(null);
            setForm(emptyForm);
            setIsCreating(true);
          }}
        >
          Create Service Report
        </Button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Reports"
          value={reports.length}
          description="All available report records"
        />

        <MetricCard
          title="Source Reports"
          value={sourceCount}
          description="Based on supplied technical reports"
        />

        <MetricCard
          title="Drafts"
          value={draftCount}
          description="New demo reports awaiting completion"
        />

        <MetricCard
          title="Submitted"
          value={submittedCount}
          description="Reports submitted in the demo workflow"
        />
      </div>

      {/* Reports Table */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Technical Service Reports
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Review project-linked field service documentation.
            </p>
          </div>

          <Input
            placeholder="Search reports, projects or clients..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full sm:w-72"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02]">
              <tr className="text-xs text-gray-500 dark:text-gray-400">
                <th className="px-5 py-4 font-medium">Report</th>
                <th className="px-5 py-4 font-medium">Project / Client</th>
                <th className="px-5 py-4 font-medium">Equipment</th>
                <th className="px-5 py-4 font-medium">Engineer</th>
                <th className="px-5 py-4 font-medium">Condition</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td className="px-5 py-4">
                    <p className="font-medium text-brand-500">
                      {report.id}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {report.workOrderId}
                    </p>
                  </td>

                  <td className="max-w-xs px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {report.projectTitle}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {report.client}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-white">
                      {report.equipment}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {report.model} · S/N: {report.serialNumber}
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
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-gray-500"
                  >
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
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                New Technical Field Service Report
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Create a project-linked technical report. Unknown information
                can be left blank.
              </p>
            </div>

            <Button variant="outline" onClick={closeForm}>
              Cancel
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Project and Equipment */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Project and Equipment Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Work Order / Project
                  </label>

                  <select
                    value={form.workOrderId}
                    onChange={(event) =>
                      updateField("workOrderId", event.target.value)
                    }
                    required
                    className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 dark:border-gray-700 dark:text-white"
                  >
                    {workOrders.map((order) => (
                      <option key={order.id} value={order.id}>
                        {order.id} — {order.projectTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Engineer
                  </label>

                  <Input
                    placeholder="Enter engineer name"
                    value={form.engineer}
                    onChange={(event) =>
                      updateField("engineer", event.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Service Date
                  </label>

                  <Input
                    type="date"
                    value={form.serviceDate}
                    onChange={(event) =>
                      updateField("serviceDate", event.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Equipment Condition
                  </label>

                  <select
                    value={form.equipmentCondition}
                    onChange={(event) =>
                      updateField(
                        "equipmentCondition",
                        event.target.value,
                      )
                    }
                    className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 dark:border-gray-700 dark:text-white"
                  >
                    <option value="Not assessed">Not assessed</option>
                    <option value="Operational">Operational</option>
                    <option value="Needs Monitoring">Needs Monitoring</option>
                    <option value="Requires Repair">Requires Repair</option>
                  </select>
                </div>
              </div>

              {selectedWorkOrder && (
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Selected equipment
                  </p>

                  <p className="mt-1 font-medium text-gray-800 dark:text-white">
                    {selectedWorkOrder.equipment} — {selectedWorkOrder.model}
                  </p>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Client: {selectedWorkOrder.client}
                  </p>

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Serial number: {selectedWorkOrder.serialNumber}
                  </p>

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Site: {selectedWorkOrder.location}
                  </p>
                </div>
              )}
            </section>

            {/* Technical Report Sections */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Technical Inspection and Findings
              </h3>

              <Textarea
                placeholder="Record pre-inspection condition, dismantling observations, component inspection and identified defects..."
                rows={4}
                value={form.findings}
                onChange={(event) =>
                  updateField("findings", event.target.value)
                }
              />
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Work Performed
              </h3>

              <Textarea
                placeholder="Record dismantling, cleaning, repairs, refurbishment, assembly, servicing and other work completed..."
                rows={4}
                value={form.workPerformed}
                onChange={(event) =>
                  updateField("workPerformed", event.target.value)
                }
              />
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Measurements and Technical Parameters
              </h3>

              <Textarea
                placeholder="Enter measured clearances, alignment readings, torque values, run hours, operating parameters and units. Do not enter estimated values."
                rows={4}
                value={form.measurements}
                onChange={(event) =>
                  updateField("measurements", event.target.value)
                }
              />
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Materials and Parts Consumed
              </h3>

              <Textarea
                placeholder="Record part descriptions, part numbers, quantities and material references..."
                rows={3}
                value={form.materialsUsed}
                onChange={(event) =>
                  updateField("materialsUsed", event.target.value)
                }
              />
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Testing and Commissioning
              </h3>

              <Textarea
                placeholder="Record startup checks, trial runs, load testing, alarm/interlock verification and performance observations..."
                rows={4}
                value={form.testingCommissioning}
                onChange={(event) =>
                  updateField("testingCommissioning", event.target.value)
                }
              />
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Recommendations and Outstanding Issues
              </h3>

              <Textarea
                placeholder="Record technical recommendations, pending work, monitoring requirements and follow-up actions..."
                rows={3}
                value={form.recommendations}
                onChange={(event) =>
                  updateField("recommendations", event.target.value)
                }
              />
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                Conclusion and Handover
              </h3>

              <Textarea
                placeholder="Record the technical conclusion, handover status, client observations and outstanding sign-off requirements..."
                rows={3}
                value={form.handoverNotes}
                onChange={(event) =>
                  updateField("handoverNotes", event.target.value)
                }
              />
            </section>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
              <Button type="button" variant="outline" onClick={closeForm}>
                Cancel
              </Button>

              <Button type="submit">
                Save Draft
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
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Report Details — {selectedReport.id}
                </h2>

                <Badge className={statusStyles[selectedReport.status]}>
                  {selectedReport.status}
                </Badge>
              </div>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {selectedReport.workOrderId} · {selectedReport.projectReference}
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => setSelectedReport(null)}
            >
              Close
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              ["Client", selectedReport.client],
              ["Project", selectedReport.projectTitle],
              ["Site", selectedReport.location],
              ["Engineer", selectedReport.engineer],
              ["Service Date", selectedReport.serviceDate],
              ["Equipment", selectedReport.equipment],
              ["Model", selectedReport.model],
              ["Serial Number", selectedReport.serialNumber],
              ["Equipment Condition", selectedReport.equipmentCondition],
              ["Hours Worked", selectedReport.hoursWorked],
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

          <div className="my-6 border-t border-gray-200 dark:border-gray-800" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ReportSection
              title="Inspection Findings"
              value={selectedReport.findings}
            />

            <ReportSection
              title="Work Performed"
              value={selectedReport.workPerformed}
            />

            <ReportSection
              title="Measurements and Technical Parameters"
              value={selectedReport.measurements}
            />

            <ReportSection
              title="Materials and Parts Consumed"
              value={selectedReport.materialsUsed}
            />

            <ReportSection
              title="Testing and Commissioning"
              value={selectedReport.testingCommissioning}
            />

            <ReportSection
              title="Recommendations"
              value={selectedReport.recommendations}
            />

            <ReportSection
              title="Conclusion and Handover"
              value={selectedReport.handoverNotes}
            />

            <ReportSection
              title="Source Document"
              value={selectedReport.sourceDocument}
            />
          </div>
        </div>
      )}
    </div>
  );
}