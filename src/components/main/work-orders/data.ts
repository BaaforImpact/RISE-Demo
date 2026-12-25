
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
  equipment: string;
  equipmentId: string;
  location: string;
  assignedTo: string;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  createdDate: string;
  dueDate: string;
  description: string;
}

export const workOrders: WorkOrder[] = [
  {
    id: "WO-2026-001",
    requestId: "SR-2026-001",
    equipment: "Hydraulic Pump",
    equipmentId: "HP-042",
    location: "North Industrial Plant",
    assignedTo: "Ahmed Khan",
    priority: "Critical",
    status: "In Progress",
    createdDate: "25 Dec 2026",
    dueDate: "26 Dec 2026",
    description:
      "Investigate hydraulic pressure drop and abnormal operating noise. Inspect pump assembly and identify the cause of the failure.",
  },
  {
    id: "WO-2026-002",
    requestId: "SR-2026-002",
    equipment: "Air Compressor",
    equipmentId: "CP-018",
    location: "East Processing Unit",
    assignedTo: "Usman Ali",
    priority: "High",
    status: "Assigned",
    createdDate: "24 Dec 2026",
    dueDate: "27 Dec 2026",
    description:
      "Inspect reduced compressor performance and investigate elevated operating temperature.",
  },
  {
    id: "WO-2026-003",
    requestId: "SR-2026-003",
    equipment: "Cooling Tower",
    equipmentId: "CT-006",
    location: "Main Production Facility",
    assignedTo: "Hassan Raza",
    priority: "Medium",
    status: "Completed",
    createdDate: "23 Dec 2026",
    dueDate: "25 Dec 2026",
    description:
      "Inspect cooling efficiency and complete the required maintenance work.",
  },
  {
    id: "WO-2026-004",
    requestId: "SR-2026-004",
    equipment: "Generator",
    equipmentId: "GN-012",
    location: "South Power Station",
    assignedTo: "Bilal Ahmed",
    priority: "High",
    status: "Pending",
    createdDate: "23 Dec 2026",
    dueDate: "28 Dec 2026",
    description:
      "Investigate increased vibration during generator operation.",
  },
  {
    id: "WO-2026-005",
    requestId: "SR-2026-005",
    equipment: "Industrial Motor",
    equipmentId: "MT-031",
    location: "North Industrial Plant",
    assignedTo: "Not Assigned",
    priority: "Low",
    status: "On Hold",
    createdDate: "22 Dec 2026",
    dueDate: "30 Dec 2026",
    description:
      "Perform a routine inspection of the industrial motor.",
  },
];
