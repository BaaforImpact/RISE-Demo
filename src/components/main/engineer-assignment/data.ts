
export type EngineerStatus = "Available" | "Assigned" | "On Leave";

export interface Engineer {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialization: string[];
  location: string;
  status: EngineerStatus;
  activeJobs: number;
  completedJobs: number;
  phone: string;
}

export interface AssignmentWorkOrder {
  id: string;
  equipment: string;
  equipmentId: string;
  location: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "Pending" | "Assigned" | "In Progress";
  assignedTo: string;
  dueDate: string;
}

export const engineers: Engineer[] = [
  {
    id: "ENG-001",
    name: "Ahmed Khan",
    initials: "AK",
    role: "Senior Mechanical Engineer",
    specialization: ["Hydraulic Systems", "Pumps", "Mechanical"],
    location: "North Industrial Plant",
    status: "Assigned",
    activeJobs: 2,
    completedJobs: 34,
    phone: "+92 300 1234567",
  },
  {
    id: "ENG-002",
    name: "Usman Ali",
    initials: "UA",
    role: "Mechanical Engineer",
    specialization: ["Compressors", "Rotating Equipment"],
    location: "East Processing Unit",
    status: "Assigned",
    activeJobs: 1,
    completedJobs: 28,
    phone: "+92 301 2345678",
  },
  {
    id: "ENG-003",
    name: "Hassan Raza",
    initials: "HR",
    role: "Electrical Engineer",
    specialization: ["Electrical Systems", "Motors"],
    location: "Main Production Facility",
    status: "Available",
    activeJobs: 0,
    completedJobs: 41,
    phone: "+92 302 3456789",
  },
  {
    id: "ENG-004",
    name: "Bilal Ahmed",
    initials: "BA",
    role: "Maintenance Engineer",
    specialization: ["Generators", "Power Systems"],
    location: "South Power Station",
    status: "Assigned",
    activeJobs: 3,
    completedJobs: 22,
    phone: "+92 303 4567890",
  },
  {
    id: "ENG-005",
    name: "Ali Hussain",
    initials: "AH",
    role: "Mechanical Technician",
    specialization: ["Industrial Motors", "Preventive Maintenance"],
    location: "North Industrial Plant",
    status: "Available",
    activeJobs: 0,
    completedJobs: 19,
    phone: "+92 304 5678901",
  },
  {
    id: "ENG-006",
    name: "Farhan Malik",
    initials: "FM",
    role: "Electrical Technician",
    specialization: ["Control Panels", "Electrical Systems"],
    location: "East Processing Unit",
    status: "On Leave",
    activeJobs: 0,
    completedJobs: 16,
    phone: "+92 305 6789012",
  },
];

export const assignmentWorkOrders: AssignmentWorkOrder[] = [
  {
    id: "WO-2026-001",
    equipment: "Hydraulic Pump",
    equipmentId: "HP-042",
    location: "North Industrial Plant",
    priority: "Critical",
    status: "In Progress",
    assignedTo: "Ahmed Khan",
    dueDate: "26 Dec 2026",
  },
  {
    id: "WO-2026-002",
    equipment: "Air Compressor",
    equipmentId: "CP-018",
    location: "East Processing Unit",
    priority: "High",
    status: "Assigned",
    assignedTo: "Usman Ali",
    dueDate: "27 Dec 2026",
  },
  {
    id: "WO-2026-004",
    equipment: "Generator",
    equipmentId: "GN-012",
    location: "South Power Station",
    priority: "High",
    status: "Pending",
    assignedTo: "Not Assigned",
    dueDate: "28 Dec 2026",
  },
  {
    id: "WO-2026-005",
    equipment: "Industrial Motor",
    equipmentId: "MT-031",
    location: "North Industrial Plant",
    priority: "Low",
    status: "Pending",
    assignedTo: "Not Assigned",
    dueDate: "30 Dec 2026",
  },
];
