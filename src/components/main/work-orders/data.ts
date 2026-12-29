import {
  projects,
  getClient,
  getSite,
  getAsset,
} from "../shared/rise-data";

import { serviceRequests } from "../service-requests/data";

export type WorkOrderStatus =
  | "Pending"
  | "Assigned"
  | "In Progress"
  | "On Hold"
  | "Completed";

export type WorkOrderPriority =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

export interface WorkOrder {
  id: string;
  requestId: string;
  projectId: string;
  projectReference: string;
  projectTitle: string;
  client: string;
  equipment: string;
  equipmentId: string;
  serialNumber: string;
  model: string;
  location: string;
  assignedTo: string;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  createdDate: string;
  dueDate: string;
  description: string;
  recordType: "Illustrative demo record";
  assetId?: string;
  clientId?: string;
  siteId?: string;
}

export const workOrders: WorkOrder[] = projects.map(
  (project, index) => {
    const request = serviceRequests.find(
      (item) => item.projectId === project.id,
    );

    const asset = request?.assetId
      ? getAsset(request.assetId)
      : undefined;

    const client = getClient(project.clientId);
    const site = getSite(project.siteId);

    const assignedTo =
      index === 0
        ? "Ahmed Khan"
        : index === 1
          ? "Usman Ali"
          : "Unassigned";

    return {
      id: `WO-DEMO-${String(index + 1).padStart(3, "0")}`,

      requestId: request?.id ?? "Not linked",

      projectId: project.id,
      projectReference: project.reference,
      projectTitle: project.title,

      client: client?.name ?? "Unknown client",

      equipment: asset?.name ?? "Multiple assets",
      equipmentId: asset?.id ?? "Multiple",
      serialNumber: asset?.serialNumber ?? "Not specified",
      model: asset?.model ?? "Not specified",

      location: site?.name ?? "Not specified",

      assignedTo,
      priority: request?.priority ?? "Medium",

      status:
        project.status === "Completed"
          ? "Completed"
          : assignedTo !== "Unassigned"
            ? "Assigned"
            : "Pending",

      createdDate: "Not specified",
      dueDate: "Not specified",

      description:
        request?.description ?? project.description,

      recordType: "Illustrative demo record",

      assetId: asset?.id,
      clientId: project.clientId,
      siteId: project.siteId,
    };
  },
);