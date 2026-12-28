
import { fieldServiceReports } from "../field-service/data";

export type ClosureStatus =
  | "Technical Record"
  | "Awaiting Review"
  | "Closed";

export interface JobClosure {
  id: string;
  workOrderId: string;
  projectId: string;
  projectReference: string;
  projectTitle: string;
  client: string;
  equipment: string;
  equipmentId: string;
  model: string;
  serialNumber: string;
  location: string;
  engineer: string;
  completionDate: string;

  assetId?: string;
  clientId?: string;
  siteId?: string;

  labourHours: string;
  hourlyRate: string;
  labourCost: string;
  partsCost: string;
  additionalCost: string;
  totalCost: string;

  closureStatus: ClosureStatus;
  workSummary: string;
  closureNotes: string;
  testingSummary: string;
  recommendations: string;
  sourceDocument: string;
}

export const jobClosures: JobClosure[] = fieldServiceReports.map(
  (report, index) => ({
    id: `JC-DEMO-${String(index + 1).padStart(3, "0")}`,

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

    labourHours: "Not provided",
    hourlyRate: "Not provided",
    labourCost: "Not provided",
    partsCost: "Not provided",
    additionalCost: "Not provided",
    totalCost: "Not provided",

    closureStatus: "Technical Record",

    workSummary: report.workPerformed,
    closureNotes: report.handoverNotes,
    testingSummary: report.testingCommissioning,
    recommendations: report.recommendations,

    sourceDocument: report.sourceDocument,
  }),
);
