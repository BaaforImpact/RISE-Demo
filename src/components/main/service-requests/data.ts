
export type RequestStatus =
  | "New"
  | "Under Review"
  | "Approved"
  | "Rejected";

export type RequestPriority =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

export interface ServiceRequest {
  id: string;
  equipment: string;
  equipmentId: string;
  location: string;
  reportedBy: string;
  date: string;
  priority: RequestPriority;
  status: RequestStatus;
  description: string;
  assetId?: string;
  clientId?: string;
  siteId?: string;
  projectId?: string;
}

export const serviceRequests: ServiceRequest[] = [
  {
    id: "SR-2026-001",
    equipment: "Superior Engine 16SGTD",
    equipmentId: "SN 355609",
    location: "CFEC Unit-C, MOL Pakistan",
    reportedBy: "Ahmed Khan",
    date: "25 Dec 2026",
    priority: "Critical",
    status: "New",
    description:
      "Illustrative request: Engine performance requires urgent inspection. Check operating condition, mechanical components and maintenance requirements.",
    assetId: "ASSET-001",
    clientId: "CLIENT-001",
    siteId: "SITE-001",
    projectId: "PROJECT-001",
  },
  {
    id: "SR-2026-002",
    equipment: "GE GEMINI Compressor FS604",
    equipmentId: "SN 300016949",
    location: "GEMINI FS604 Facility, MARI Energies",
    reportedBy: "Usman Ali",
    date: "24 Dec 2026",
    priority: "High",
    status: "Under Review",
    description:
      "Illustrative request: Compressor operating performance requires inspection, including mechanical condition, lubrication and operating parameters.",
    assetId: "ASSET-002",
    clientId: "CLIENT-002",
    siteId: "SITE-002",
    projectId: "PROJECT-002",
  },
  {
    id: "SR-2026-003",
    equipment: "Superior Engine 16SGT",
    equipmentId: "SN 337759",
    location: "KAD FEC, UEP",
    reportedBy: "Hassan Raza",
    date: "23 Dec 2026",
    priority: "Medium",
    status: "Approved",
    description:
      "Illustrative request: Inspection of engine ignition system and associated components. Verify system condition and identify any required corrective maintenance.",
    assetId: "ASSET-003",
    clientId: "CLIENT-003",
    siteId: "SITE-003",
    projectId: "PROJECT-003",
  },
  {
    id: "SR-2026-004",
    equipment: "CAT Gas Engine G398 TA",
    equipmentId: "ASSET-005",
    location: "C-4601 Facility, UEP",
    reportedBy: "Bilal Ahmed",
    date: "23 Dec 2026",
    priority: "High",
    status: "New",
    description:
      "Illustrative request: Review engine control system condition, including control logic, alarms, interlocks and operational verification.",
    assetId: "ASSET-005",
    clientId: "CLIENT-003",
    siteId: "SITE-004",
    projectId: "PROJECT-004",
  },
  {
    id: "SR-2026-005",
    equipment: "Pneumatic Oil Pumps",
    equipmentId: "ASSET-009",
    location: "Central Engine and Lube Oil Storage Facility, MOL Pakistan",
    reportedBy: "Ali Hussain",
    date: "22 Dec 2026",
    priority: "Low",
    status: "New",
    description:
      "Illustrative request: Inspect the two independent pneumatic oil pumps and verify the engine and compressor oil transfer system.",
    assetId: "ASSET-009",
    clientId: "CLIENT-001",
    siteId: "SITE-005",
    projectId: "PROJECT-005",
  },
];
