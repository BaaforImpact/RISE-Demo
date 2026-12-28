
import { workOrders as initialWorkOrders } from "../work-orders/data";
import type { WorkOrder } from "../work-orders/data";

import type { ServiceRequest } from "../service-requests/data";

import { engineers as initialEngineers } from "../engineer-assignment/data";
import type { Engineer } from "../engineer-assignment/data";

import { fieldServiceReports as initialFieldServiceReports } from "../field-service/data";
import type { FieldServiceReport } from "../field-service/data";

import {
  assets,
  clients,
  projects,
  sites,
} from "./rise-data";

let currentWorkOrders: WorkOrder[] = [...initialWorkOrders];
let currentEngineers: Engineer[] = [...initialEngineers];
let currentFieldServiceReports: FieldServiceReport[] = [
  ...initialFieldServiceReports,
];

const listeners = new Set<() => void>();
const fieldServiceReportListeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function notifyFieldServiceReportListeners() {
  fieldServiceReportListeners.forEach((listener) => listener());
}

export function getWorkOrders() {
  return currentWorkOrders;
}

export function getEngineers() {
  return currentEngineers;
}

export function getFieldServiceReports() {
  return currentFieldServiceReports;
}

export function subscribeWorkOrders(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function subscribeFieldServiceReports(listener: () => void) {
  fieldServiceReportListeners.add(listener);

  return () => {
    fieldServiceReportListeners.delete(listener);
  };
}

export function addFieldServiceReport(report: FieldServiceReport) {
  if (
    currentFieldServiceReports.some(
      (item) => item.id === report.id,
    )
  ) {
    return;
  }

  currentFieldServiceReports = [
    ...currentFieldServiceReports,
    report,
  ];

  notifyFieldServiceReportListeners();
}

export function addWorkOrderFromRequest(request: ServiceRequest) {
  if (
    currentWorkOrders.some(
      (order) => order.requestId === request.id,
    )
  ) {
    return;
  }

  const asset = request.assetId
    ? assets.find((item) => item.id === request.assetId)
    : undefined;

  const project = request.projectId
    ? projects.find((item) => item.id === request.projectId)
    : asset
      ? projects.find((item) => item.assetIds.includes(asset.id))
      : undefined;

  const clientId = asset?.clientId ?? request.clientId;
  const siteId = asset?.siteId ?? request.siteId;

  const client = clientId
    ? clients.find((item) => item.id === clientId)
    : undefined;

  const site = siteId
    ? sites.find((item) => item.id === siteId)
    : undefined;

  const nextNumber =
    Math.max(
      0,
      ...currentWorkOrders.map((order) =>
        Number(order.id.match(/\d+$/)?.[0] ?? 0),
      ),
    ) + 1;

  const newWorkOrder: WorkOrder = {
    id: `WO-DEMO-${String(nextNumber).padStart(3, "0")}`,
    requestId: request.id,

    assetId: asset?.id,
    clientId,
    siteId,

    projectId: project?.id ?? "Not linked",
    projectReference: project?.reference ?? "Not linked",
    projectTitle: project?.title ?? "Service request",

    client: client?.name ?? "Not provided",

    equipment: asset?.name ?? request.equipment,
    equipmentId: asset?.id ?? request.equipmentId,
    serialNumber: asset?.serialNumber ?? "Not provided",
    model: asset?.model ?? "Not provided",

    location: site?.name ?? request.location,

    assignedTo: "Unassigned",
    priority: request.priority,
    status: "Pending",

    createdDate: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),

    dueDate: "Not scheduled",
    description: request.description,
    recordType: "Illustrative demo record",
  };

  currentWorkOrders = [...currentWorkOrders, newWorkOrder];

  notifyListeners();
}

export function assignWorkOrderToEngineer(
  workOrderId: string,
  engineerId: string,
) {
  const order = currentWorkOrders.find(
    (item) => item.id === workOrderId,
  );

  const engineer = currentEngineers.find(
    (item) => item.id === engineerId,
  );

  if (!order || !engineer) return;

  if (engineer.status !== "Available") return;

  if (
    order.assignedTo !== "Unassigned" &&
    order.assignedTo !== "Not Assigned"
  ) {
    return;
  }

  currentWorkOrders = currentWorkOrders.map((item) =>
    item.id === workOrderId
      ? {
          ...item,
          assignedTo: engineer.name,
          status: "Assigned",
        }
      : item,
  );

  currentEngineers = currentEngineers.map((item) =>
    item.id === engineerId
      ? {
          ...item,
          status: "Assigned",
          activeJobs: item.activeJobs + 1,
        }
      : item,
  );

  notifyListeners();
}
