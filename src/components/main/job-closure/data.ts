
export type ClosureStatus = "Awaiting Review" | "Closed";

export interface JobClosure {
  id: string;
  workOrderId: string;
  equipment: string;
  equipmentId: string;
  location: string;
  engineer: string;
  completionDate: string;
  labourHours: number;
  hourlyRate: number;
  partsCost: number;
  additionalCost: number;
  closureStatus: ClosureStatus;
  workSummary: string;
  closureNotes: string;
}

export const jobClosures: JobClosure[] = [
  {
    id: "JC-2026-001",
    workOrderId: "WO-2026-001",
    equipment: "Hydraulic Pump",
    equipmentId: "HP-042",
    location: "North Industrial Plant",
    engineer: "Ahmed Khan",
    completionDate: "26 Dec 2026",
    labourHours: 3.5,
    hourlyRate: 2500,
    partsCost: 8500,
    additionalCost: 1500,
    closureStatus: "Awaiting Review",
    workSummary:
      "Hydraulic pump inspection completed. Worn seal identified and replaced. Pressure testing performed after maintenance.",
    closureNotes:
      "Pump pressure restored to the recommended operating range. Equipment tested and handed over for monitoring.",
  },
  {
    id: "JC-2026-002",
    workOrderId: "WO-2026-002",
    equipment: "Air Compressor",
    equipmentId: "CP-018",
    location: "East Processing Unit",
    engineer: "Usman Ali",
    completionDate: "25 Dec 2026",
    labourHours: 2,
    hourlyRate: 2200,
    partsCost: 3200,
    additionalCost: 500,
    closureStatus: "Closed",
    workSummary:
      "Air intake filter replaced and compressor cooling ventilation inspected.",
    closureNotes:
      "Temperature returned to the normal operating range after maintenance.",
  },
  {
    id: "JC-2026-003",
    workOrderId: "WO-2026-003",
    equipment: "Cooling Tower",
    equipmentId: "CT-006",
    location: "Main Production Facility",
    engineer: "Hassan Raza",
    completionDate: "24 Dec 2026",
    labourHours: 4,
    hourlyRate: 2400,
    partsCost: 4500,
    additionalCost: 1000,
    closureStatus: "Closed",
    workSummary:
      "Cooling tower inspection and maintenance completed. Water distribution system cleaned and checked.",
    closureNotes:
      "Cooling efficiency improved. Routine monitoring recommended.",
  },
];

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);

export const calculateLabourCost = (job: JobClosure) =>
  job.labourHours * job.hourlyRate;

export const calculateTotalCost = (job: JobClosure) =>
  calculateLabourCost(job) + job.partsCost + job.additionalCost;
