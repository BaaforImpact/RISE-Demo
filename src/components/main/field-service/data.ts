
import { workOrders } from "../work-orders/data";

export type ReportStatus = "Source Report" | "Draft" | "Submitted";

export type EquipmentCondition =
  | "Not assessed"
  | "Operational"
  | "Needs Monitoring"
  | "Requires Repair";

export interface FieldServiceCosting {
  labourHours: string;
  hourlyRate: string;
  partsCost: string;
  additionalCost: string;
}

export interface FieldServiceReport {
  id: string;
  workOrderId: string;
  projectId: string;
  projectReference: string;
  projectTitle: string;

  assetId?: string;
  clientId?: string;
  siteId?: string;

  client: string;
  equipment: string;
  equipmentId: string;
  model: string;
  serialNumber: string;
  location: string;
  engineer: string;
  serviceDate: string;

  findings: string;
  workPerformed: string;
  measurements: string;
  materialsUsed: string;
  testingCommissioning: string;
  recommendations: string;
  handoverNotes: string;

  equipmentCondition: EquipmentCondition;
  hoursWorked: string;
  costing?: FieldServiceCosting;
  status: ReportStatus;
  sourceDocument: string;
}

const getWorkOrder = (projectId: string) =>
  workOrders.find((order) => order.projectId === projectId);

const createSourceReport = (
  projectId: string,
  id: string,
  sourceDocument: string,
  findings: string,
  workPerformed: string,
  testingCommissioning: string,
  recommendations: string,
): FieldServiceReport => {
  const order = getWorkOrder(projectId);

  return {
    id,
    workOrderId: order?.id ?? "Not linked",
    projectId,

    assetId: order?.assetId,
    clientId: order?.clientId,
    siteId: order?.siteId,

    projectReference: order?.projectReference ?? "Not specified",
    projectTitle: order?.projectTitle ?? "Not specified",
    client: order?.client ?? "Not specified",
    equipment: order?.equipment ?? "Not specified",
    equipmentId: order?.equipmentId ?? "Not specified",
    model: order?.model ?? "Not specified",
    serialNumber: order?.serialNumber ?? "Not specified",
    location: order?.location ?? "Not specified",

    engineer: "Not specified in demo data",
    serviceDate: "Not specified in extracted project summary",

    findings,
    workPerformed,
    measurements:
      "Refer to the original technical field service report. Individual readings have not been transcribed into this demo record.",
    materialsUsed:
      "Refer to the original technical field service report. Material quantities have not been transcribed into this demo record.",
    testingCommissioning,
    recommendations,
    handoverNotes:
      "Refer to the original source report for the documented conclusion and handover details.",

    equipmentCondition: "Not assessed",
    hoursWorked: "Not provided",
    status: "Source Report",
    sourceDocument,
  };
};

export const fieldServiceReports: FieldServiceReport[] = [
  createSourceReport(
    "PROJECT-001",
    "FSR-DEMO-001",
    "Technical FSR MOH of Superior Engine 16SGT, CFEC Unit-C MOL Pakistan.pdf",
    "The source report documents the major overhaul of the Superior Engine 16SGTD, serial number 355609, at MOL Pakistan's CFEC Unit-C.",
    "Documented activities include pre-dismantling inspection, dismantling, component inspection, refurbishment, assembly, clearance checks and engine-related overhaul activities.",
    "The report documents break-in, alignment, operating parameters and commissioning activities.",
    "Refer to the original report for its technical recommendations and outstanding observations.",
  ),

  createSourceReport(
    "PROJECT-002",
    "FSR-DEMO-002",
    "Technical Field Service Report MOH - GEMNI FS604.pdf",
    "The source report documents the major overhaul of the GE GEMINI FS604 compressor, serial number 300016949, for MARI Energies.",
    "Documented activities include mechanical inspection, component measurements, electrical and instrumentation inspection, lubrication-system verification, torqueing and assembly-related work.",
    "The report documents startup and operational monitoring following the overhaul.",
    "Refer to the original report for its technical recommendations and outstanding observations.",
  ),

  createSourceReport(
    "PROJECT-003",
    "FSR-DEMO-003",
    "Technical FSR- KAD FEC -Ignition System Upgrade.pdf",
    "The source report documents an ignition system upgrade at UEP KAD FEC involving a Superior Engine 16SGT, serial number 337759, and WH64 compressor, serial number 337720.",
    "The documented upgrade includes the Altronic CPU-95 and DET-1600 ignition-system equipment.",
    "Refer to the original report for the recorded installation checks and verification activities.",
    "Refer to the original report for its technical recommendations and outstanding observations.",
  ),

  createSourceReport(
    "PROJECT-004",
    "FSR-DEMO-004",
    "UEP C-4601 Technical FSR Control System Upgration.pdf",
    "The source report documents a control-system upgrade at UEP C-4601 involving a CAT G398 TA engine and Ariel JGE2 compressor.",
    "Documented activities include FATEK PLC and HMI implementation, control-logic configuration, and alarm and interlock work.",
    "The report documents system testing and verification activities.",
    "Refer to the original report for its technical recommendations and outstanding observations.",
  ),
];
