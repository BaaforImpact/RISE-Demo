
export interface FieldServiceReport {
  id: string;
  workOrderId: string;
  equipment: string;
  equipmentId: string;
  location: string;
  engineer: string;
  serviceDate: string;
  findings: string;
  workPerformed: string;
  partsUsed: string;
  recommendations: string;
  equipmentCondition: "Operational" | "Needs Monitoring" | "Requires Repair";
  hoursWorked: number;
  status: "Draft" | "Submitted";
}

export const fieldServiceReports: FieldServiceReport[] = [
  {
    id: "FSR-2026-001",
    workOrderId: "WO-2026-001",
    equipment: "Hydraulic Pump",
    equipmentId: "HP-042",
    location: "North Industrial Plant",
    engineer: "Ahmed Khan",
    serviceDate: "26 Dec 2026",
    findings:
      "Hydraulic pressure was below the recommended operating range. Abnormal noise was detected near the pump assembly. Inspection identified a worn seal and possible internal leakage.",
    workPerformed:
      "Inspected pump assembly, checked hydraulic pressure, examined seals and connections, and performed initial diagnostic testing.",
    partsUsed: "Hydraulic seal kit — 1 unit",
    recommendations:
      "Replace the worn seal, refill hydraulic fluid to the specified level and perform a pressure test before returning the equipment to normal operation.",
    equipmentCondition: "Requires Repair",
    hoursWorked: 3.5,
    status: "Submitted",
  },
  {
    id: "FSR-2026-002",
    workOrderId: "WO-2026-002",
    equipment: "Air Compressor",
    equipmentId: "CP-018",
    location: "East Processing Unit",
    engineer: "Usman Ali",
    serviceDate: "25 Dec 2026",
    findings:
      "Operating temperature was elevated. Air intake filter showed signs of contamination.",
    workPerformed:
      "Checked temperature readings, inspected intake filter and examined cooling ventilation.",
    partsUsed: "Air filter — 1 unit",
    recommendations:
      "Replace the intake filter and monitor compressor temperature during the next operating cycle.",
    equipmentCondition: "Needs Monitoring",
    hoursWorked: 2,
    status: "Draft",
  },
];
