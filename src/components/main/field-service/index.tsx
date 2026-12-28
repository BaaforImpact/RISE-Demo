
"use client";

import {
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BoxIcon } from "@/icons";

import MetricCard from "../dashboard/ecommerce/metrics/metric-card";

import {
  addFieldServiceReport,
  getFieldServiceReports,
  getWorkOrders,
  subscribeFieldServiceReports,
  subscribeWorkOrders,
} from "../shared/workflow-store";

import {
  type EquipmentCondition,
  type FieldServiceReport,
  type ReportStatus,
} from "./data";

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

const columns = [
  "Report",
  "Project / Client",
  "Equipment",
  "Engineer",
  "Condition",
  "Status",
  "Action",
];

const textSections = [
  {
    field: "findings",
    title: "Technical Inspection and Findings",
    detailTitle: "Inspection Findings",
    rows: 4,
    placeholder:
      "Record pre-inspection condition, dismantling observations, component inspection and identified defects...",
  },
  {
    field: "workPerformed",
    title: "Work Performed",
    detailTitle: "Work Performed",
    rows: 4,
    placeholder:
      "Record dismantling, cleaning, repairs, refurbishment, assembly, servicing and other work completed...",
  },
  {
    field: "measurements",
    title: "Measurements and Technical Parameters",
    detailTitle: "Measurements and Technical Parameters",
    rows: 4,
    placeholder:
      "Enter measured clearances, alignment readings, torque values, run hours, operating parameters and units. Do not enter estimated values.",
  },
  {
    field: "materialsUsed",
    title: "Materials and Parts Consumed",
    detailTitle: "Materials and Parts Consumed",
    rows: 3,
    placeholder:
      "Record part descriptions, part numbers, quantities and material references...",
  },
  {
    field: "testingCommissioning",
    title: "Testing and Commissioning",
    detailTitle: "Testing and Commissioning",
    rows: 4,
    placeholder:
      "Record startup checks, trial runs, load testing, alarm/interlock verification and performance observations...",
  },
  {
    field: "recommendations",
    title: "Recommendations and Outstanding Issues",
    detailTitle: "Recommendations",
    rows: 3,
    placeholder:
      "Record technical recommendations, pending work, monitoring requirements and follow-up actions...",
  },
  {
    field: "handoverNotes",
    title: "Conclusion and Handover",
    detailTitle: "Conclusion and Handover",
    rows: 3,
    placeholder:
      "Record the technical conclusion, handover status, client observations and outstanding sign-off requirements...",
  },
] as const;

const emptyForm = {
  workOrderId: "",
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

const costInputs = [
  { field: "labourHours", label: "Labour Hours" },
  { field: "hourlyRate", label: "Hourly Rate (PKR)" },
  { field: "partsCost", label: "Parts and Materials (PKR)" },
  { field: "additionalCost", label: "Additional Costs (PKR)" },
] as const;

const emptyCosting = {
  labourHours: "",
  hourlyRate: "",
  partsCost: "",
  additionalCost: "",
};

type Costing = typeof emptyCosting;
type Report = FieldServiceReport;

const formatPKR = (amount: number) =>
  `PKR ${amount.toLocaleString("en-PK")}`;

const getTotalCost = ({
  labourHours,
  hourlyRate,
  partsCost,
  additionalCost,
}: Costing) =>
  Number(labourHours) * Number(hourlyRate) +
  Number(partsCost) +
  Number(additionalCost);

const panelClassName =
  "rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]";

const headingClassName =
  "text-lg font-semibold text-gray-800 dark:text-white";

const subheadingClassName =
  "text-sm font-semibold text-gray-800 dark:text-white";

const mutedClassName = "text-sm text-gray-500 dark:text-gray-400";

const captionClassName = "text-xs text-gray-500 dark:text-gray-400";

const strongClassName =
  "font-medium text-gray-800 dark:text-white";

const selectClassName =
  "h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 dark:border-gray-700 dark:text-white";

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </span>
      {children}
    </label>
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
      <h3 className={subheadingClassName}>{title}</h3>
      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600 dark:text-gray-300">
        {value || "Not recorded"}
      </p>
    </div>
  );
}

export default function FieldService() {
  const workOrders = useSyncExternalStore(
    subscribeWorkOrders,
    getWorkOrders,
    getWorkOrders,
  );

  const reports = useSyncExternalStore(
    subscribeFieldServiceReports,
    getFieldServiceReports,
    getFieldServiceReports,
  );

  const assignableWorkOrders = useMemo(
    () =>
      workOrders.filter(
        (order) =>
          order.assignedTo !== "Unassigned" &&
          order.assignedTo !== "Not Assigned" &&
          order.assignedTo !== "",
      ),
    [workOrders],
  );

  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [includeCosting, setIncludeCosting] = useState(false);
  const [costing, setCosting] = useState(emptyCosting);

  const selectedWorkOrder = assignableWorkOrders.find(
    ({ id }) => id === form.workOrderId,
  );

  const query = search.trim().toLowerCase();

  const filteredReports = useMemo(
    () =>
      reports.filter((report) =>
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
      ),
    [reports, query],
  );

  const countByStatus = (status: ReportStatus) =>
    reports.filter((report) => report.status === status).length;

  const updateField = (
    field: keyof typeof emptyForm,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setIncludeCosting(false);
    setCosting(emptyCosting);
  };

  const openForm = () => {
    const firstOrder = assignableWorkOrders[0];

    setSelectedReport(null);

    setForm({
      ...emptyForm,
      workOrderId: firstOrder?.id ?? "",
      engineer: firstOrder?.assignedTo ?? "",
    });

    setIncludeCosting(false);
    setCosting(emptyCosting);
    setIsCreating(true);
  };

  const closeForm = () => {
    resetForm();
    setIsCreating(false);
  };

  const viewReport = (report: Report) => {
    setSelectedReport(report);
    setIsCreating(false);
  };

  const handleWorkOrderChange = (workOrderId: string) => {
    const order = assignableWorkOrders.find(
      (item) => item.id === workOrderId,
    );

    setForm((previous) => ({
      ...previous,
      workOrderId,
      engineer: order?.assignedTo ?? "",
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedWorkOrder) return;

    const newReport: Report = {
      ...form,
      id: `FSR-DEMO-${String(
        Math.max(
          0,
          ...reports.map((report) =>
            Number(report.id.match(/\d+$/)?.[0] ?? 0),
          ),
        ) + 1,
      ).padStart(3, "0")}`,

      workOrderId: selectedWorkOrder.id,
      projectId: selectedWorkOrder.projectId,

      assetId: selectedWorkOrder.assetId,
      clientId: selectedWorkOrder.clientId,
      siteId: selectedWorkOrder.siteId,

      projectReference: selectedWorkOrder.projectReference,
      projectTitle: selectedWorkOrder.projectTitle,
      client: selectedWorkOrder.client,
      equipment: selectedWorkOrder.equipment,
      equipmentId: selectedWorkOrder.equipmentId,
      model: selectedWorkOrder.model,
      serialNumber: selectedWorkOrder.serialNumber,
      location: selectedWorkOrder.location,

      engineer: selectedWorkOrder.assignedTo,
      serviceDate: form.serviceDate || "Not specified",

      hoursWorked:
        includeCosting && costing.labourHours
          ? `${costing.labourHours} hrs`
          : "Not provided",

      costing: includeCosting ? { ...costing } : undefined,
      status: "Draft",
      sourceDocument: "Created in RISE demo",
    };

    addFieldServiceReport(newReport);
    setSelectedReport(newReport);
    closeForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Field Service Reports
          </h1>
          <p className={`mt-1 ${mutedClassName}`}>
            Document technical inspections, engineering work, testing and equipment handover.
          </p>
        </div>

        <Button
          onClick={openForm}
          disabled={assignableWorkOrders.length === 0}
        >
          Create Service Report
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <MetricCard
          icon={<BoxIcon />}
          title="Total Reports"
          value={String(reports.length)}
        />
        <MetricCard
          icon={<BoxIcon />}
          title="Source Reports"
          value={String(countByStatus("Source Report"))}
        />
        <MetricCard
          icon={<BoxIcon />}
          title="Drafts"
          value={String(countByStatus("Draft"))}
        />
        <MetricCard
          icon={<BoxIcon />}
          title="Submitted"
          value={String(countByStatus("Submitted"))}
        />
      </div>

      <div className={panelClassName}>
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={headingClassName}>
              Technical Service Reports
            </h2>
            <p className={`mt-1 ${mutedClassName}`}>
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
                {columns.map((column) => (
                  <th key={column} className="px-5 py-4 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td className="px-5 py-4">
                    <p className="font-medium text-brand-500">
                      {report.id}
                    </p>
                    <p className={`mt-1 ${captionClassName}`}>
                      {report.workOrderId}
                    </p>
                  </td>

                  <td className="max-w-xs px-5 py-4">
                    <p className={strongClassName}>
                      {report.projectTitle}
                    </p>
                    <p className={`mt-1 ${captionClassName}`}>
                      {report.client}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className={strongClassName}>
                      {report.equipment}
                    </p>
                    <p className={`mt-1 ${captionClassName}`}>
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
                      onClick={() => viewReport(report)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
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

      {isCreating && (
        <div className={`${panelClassName} p-5`}>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className={headingClassName}>
                New Technical Field Service Report
              </h2>
              <p className={`mt-1 ${mutedClassName}`}>
                Create a project-linked technical report. Unknown information can be left blank.
              </p>
            </div>

            <Button variant="outline" onClick={closeForm}>
              Cancel
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <section className="space-y-4">
              <h3 className={subheadingClassName}>
                Project and Equipment Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Work Order / Project">
                  <select
                    value={form.workOrderId}
                    onChange={(event) =>
                      handleWorkOrderChange(event.target.value)
                    }
                    required
                    className={selectClassName}
                  >
                    <option value="">
                      Select an assigned work order
                    </option>

                    {assignableWorkOrders.map((order) => (
                      <option key={order.id} value={order.id}>
                        {order.id} — {order.projectTitle}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Assigned Engineer">
                  <Input
                    placeholder="Engineer will be populated from the work order"
                    value={selectedWorkOrder?.assignedTo ?? ""}
                    readOnly
                  />
                </Field>

                <Field label="Service Date">
                  <Input
                    type="date"
                    value={form.serviceDate}
                    onChange={(event) =>
                      updateField("serviceDate", event.target.value)
                    }
                  />
                </Field>

                <Field label="Equipment Condition">
                  <select
                    value={form.equipmentCondition}
                    onChange={(event) =>
                      updateField("equipmentCondition", event.target.value)
                    }
                    className={selectClassName}
                  >
                    {Object.keys(conditionStyles).map((condition) => (
                      <option key={condition} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              {selectedWorkOrder && (
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-white/[0.03]">
                  <p className={`font-medium ${captionClassName}`}>
                    Selected equipment
                  </p>
                  <p className={`mt-1 ${strongClassName}`}>
                    {selectedWorkOrder.equipment} — {selectedWorkOrder.model}
                  </p>
                  <p className={`mt-1 ${captionClassName}`}>
                    Client: {selectedWorkOrder.client}
                  </p>
                  <p className={captionClassName}>
                    Serial number: {selectedWorkOrder.serialNumber}
                  </p>
                  <p className={captionClassName}>
                    Site: {selectedWorkOrder.location}
                  </p>
                </div>
              )}
            </section>

            {textSections.map(({ field, title, placeholder, rows }) => (
              <section key={field} className="space-y-4">
                <h3 className={subheadingClassName}>{title}</h3>
                <Textarea
                  placeholder={placeholder}
                  rows={rows}
                  value={form[field]}
                  onChange={(event) =>
                    updateField(field, event.target.value)
                  }
                />
              </section>
            ))}

            <section className="space-y-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeCosting}
                  onChange={(event) =>
                    setIncludeCosting(event.target.checked)
                  }
                  className="size-4"
                />
                <span className={subheadingClassName}>
                  Add costing (optional)
                </span>
              </label>

              {includeCosting && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {costInputs.map(({ field, label }) => (
                      <Field key={field} label={label}>
                        <Input
                          type="number"
                          min="0"
                          step="any"
                          value={costing[field]}
                          onChange={(event) =>
                            setCosting((previous) => ({
                              ...previous,
                              [field]: event.target.value,
                            }))
                          }
                        />
                      </Field>
                    ))}
                  </div>

                  <p className={subheadingClassName}>
                    Total: {formatPKR(getTotalCost(costing))}
                  </p>
                </>
              )}
            </section>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
              <Button
                type="button"
                variant="outline"
                onClick={closeForm}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={!selectedWorkOrder}
              >
                Save Draft
              </Button>
            </div>
          </form>
        </div>
      )}

      {selectedReport && (
        <div className={`${panelClassName} p-5`}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className={headingClassName}>
                  Report Details — {selectedReport.id}
                </h2>
                <Badge className={statusStyles[selectedReport.status]}>
                  {selectedReport.status}
                </Badge>
              </div>

              <p className={`mt-1 ${mutedClassName}`}>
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
                <p className={`font-medium ${captionClassName}`}>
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
            {textSections.map(({ field, detailTitle }) => (
              <ReportSection
                key={field}
                title={detailTitle}
                value={selectedReport[field]}
              />
            ))}

            <ReportSection
              title="Source Document"
              value={selectedReport.sourceDocument}
            />
          </div>

          {selectedReport.costing && (
            <div className="mt-6 space-y-3 border-t border-gray-200 pt-6 dark:border-gray-800">
              <h3 className={subheadingClassName}>Costing</h3>

              {costInputs.map(({ field, label }) => (
                <div
                  key={field}
                  className="flex justify-between gap-3 text-sm"
                >
                  <span className="text-gray-500 dark:text-gray-400">
                    {label}
                  </span>
                  <span className={strongClassName}>
                    {selectedReport.costing?.[field] || "Not provided"}
                  </span>
                </div>
              ))}

              <div className={`flex justify-between gap-3 ${subheadingClassName}`}>
                <span>Total Job Cost</span>
                <span>
                  {formatPKR(getTotalCost(selectedReport.costing))}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
