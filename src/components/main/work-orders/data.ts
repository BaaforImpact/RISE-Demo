import {
  projects,
  getClient,
  getSite,
  getProjectAssets,
} from "../shared/rise-data";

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
    const client = getClient(project.clientId);
    const site = getSite(project.siteId);
    const projectAssets = getProjectAssets(project);
    const primaryAsset = projectAssets[0];

    return {
      id: `WO-DEMO-${String(index + 1).padStart(3, "0")}`,
      requestId: "Not linked",

      projectId: project.id,
      projectReference: project.reference,
      projectTitle: project.title,

      client: client?.name ?? "Unknown client",

      equipment: primaryAsset?.name ?? "Multiple assets",
      equipmentId: primaryAsset?.id ?? "Multiple",
      serialNumber: primaryAsset?.serialNumber ?? "Not specified",
      model: primaryAsset?.model ?? "Not specified",

      location: site?.name ?? "Not specified",

      assignedTo: "Unassigned",
      priority: "Medium",

      status:
        project.status === "Completed"
          ? "Completed"
          : "Pending",

      createdDate: "Not specified",
      dueDate: "Not specified",

      description: project.description,

      recordType: "Illustrative demo record",
    };
  }
);
