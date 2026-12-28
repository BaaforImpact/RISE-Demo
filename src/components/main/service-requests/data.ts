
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
    equipment: "Hydraulic Pump",
    equipmentId: "HP-042",
    location: "North Industrial Plant",
    reportedBy: "Ahmed Khan",
    date: "25 Dec 2026",
    priority: "Critical",
    status: "New",
    description:
      "Hydraulic pressure has dropped significantly. Abnormal noise detected during operation. Immediate inspection required.",
  },
  {
    id: "SR-2026-002",
    equipment: "Air Compressor",
    equipmentId: "CP-018",
    location: "East Processing Unit",
    reportedBy: "Usman Ali",
    date: "24 Dec 2026",
    priority: "High",
    status: "Under Review",
    description:
      "Compressor performance has decreased and operating temperature is above normal.",
  },
  {
    id: "SR-2026-003",
    equipment: "Cooling Tower",
    equipmentId: "CT-006",
    location: "Main Production Facility",
    reportedBy: "Hassan Raza",
    date: "23 Dec 2026",
    priority: "Medium",
    status: "Approved",
    description:
      "Cooling efficiency has reduced. Inspection and maintenance are required.",
  },
  {
    id: "SR-2026-004",
    equipment: "Generator",
    equipmentId: "GN-012",
    location: "South Power Station",
    reportedBy: "Bilal Ahmed",
    date: "23 Dec 2026",
    priority: "High",
    status: "New",
    description:
      "Generator vibration has increased during operation.",
  },
  {
    id: "SR-2026-005",
    equipment: "Industrial Motor",
    equipmentId: "MT-031",
    location: "North Industrial Plant",
    reportedBy: "Ali Hussain",
    date: "22 Dec 2026",
    priority: "Low",
    status: "New",
    description:
      "Routine inspection requested for the industrial motor.",
  },
];
