
export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Pending"
  | "Upcoming"
  | "Documented";

export type ServiceCategory =
  | "Major Overhauling"
  | "Ignition System Upgrade"
  | "Control System Upgrade"
  | "Installation & Commissioning"
  | "Storage & Supply System";

export interface Client {
  id: string;
  name: string;
}

export interface Site {
  id: string;
  clientId: string;
  name: string;
  location: string;
}

export interface Asset {
  id: string;
  clientId: string;
  siteId: string;
  name: string;
  model: string;
  serialNumber: string;
  category: string;
}

export interface RiseProject {
  id: string;
  reference: string;
  clientId: string;
  siteId: string;
  title: string;
  serviceCategory: ServiceCategory;
  status: ProjectStatus;
  assetIds: string[];
  sourceDocument: string;
  description: string;
}

export const clients: Client[] = [
  {
    id: "CLIENT-001",
    name: "MOL Pakistan Oil & Gas Co. B.V.",
  },
  {
    id: "CLIENT-002",
    name: "MARI Energies",
  },
  {
    id: "CLIENT-003",
    name: "United Energy Pakistan (UEP)",
  },
  {
    id: "CLIENT-004",
    name: "Oil and Gas Development Company Limited (OGDCL)",
  },
  {
    id: "CLIENT-005",
    name: "Pakistan Petroleum Limited (PPL)",
  },
  {
    id: "CLIENT-006",
    name: "Dewan Petroleum",
  },
  {
    id: "CLIENT-007",
    name: "Fatima Fertilizer Company Limited",
  },
];

export const sites: Site[] = [
  {
    id: "SITE-001",
    clientId: "CLIENT-001",
    name: "CFEC Unit-C",
    location: "MOL Pakistan",
  },
  {
    id: "SITE-002",
    clientId: "CLIENT-002",
    name: "GEMINI FS604 Facility",
    location: "MARI Energies",
  },
  {
    id: "SITE-003",
    clientId: "CLIENT-003",
    name: "KAD FEC",
    location: "United Energy Pakistan",
  },
  {
    id: "SITE-004",
    clientId: "CLIENT-003",
    name: "C-4601 Facility",
    location: "United Energy Pakistan",
  },
  {
    id: "SITE-005",
    clientId: "CLIENT-001",
    name: "Central Engine and Lube Oil Storage Facility",
    location: "MOL Pakistan",
  },
];

export const assets: Asset[] = [
  {
    id: "ASSET-001",
    clientId: "CLIENT-001",
    siteId: "SITE-001",
    name: "Superior Engine",
    model: "16SGTD",
    serialNumber: "355609",
    category: "Gas Engine",
  },
  {
    id: "ASSET-002",
    clientId: "CLIENT-002",
    siteId: "SITE-002",
    name: "GE GEMINI Compressor",
    model: "FS604",
    serialNumber: "300016949",
    category: "Gas Compressor",
  },
  {
    id: "ASSET-003",
    clientId: "CLIENT-003",
    siteId: "SITE-003",
    name: "Superior Engine",
    model: "16SGT",
    serialNumber: "337759",
    category: "Gas Engine",
  },
  {
    id: "ASSET-004",
    clientId: "CLIENT-003",
    siteId: "SITE-003",
    name: "Compressor",
    model: "WH64",
    serialNumber: "337720",
    category: "Compressor",
  },
  {
    id: "ASSET-005",
    clientId: "CLIENT-003",
    siteId: "SITE-004",
    name: "CAT Gas Engine",
    model: "G398 TA",
    serialNumber: "Not specified",
    category: "Gas Engine",
  },
  {
    id: "ASSET-006",
    clientId: "CLIENT-003",
    siteId: "SITE-004",
    name: "Ariel Compressor",
    model: "JGE2",
    serialNumber: "Not specified",
    category: "Compressor",
  },
  {
    id: "ASSET-007",
    clientId: "CLIENT-001",
    siteId: "SITE-005",
    name: "Engine Oil Storage Tank",
    model: "3000 Litre",
    serialNumber: "Not specified",
    category: "Storage System",
  },
  {
    id: "ASSET-008",
    clientId: "CLIENT-001",
    siteId: "SITE-005",
    name: "Compressor Oil Storage Tank",
    model: "4500 Litre",
    serialNumber: "Not specified",
    category: "Storage System",
  },
  {
    id: "ASSET-009",
    clientId: "CLIENT-001",
    siteId: "SITE-005",
    name: "Pneumatic Oil Pumps",
    model: "Two independent pumps",
    serialNumber: "Not specified",
    category: "Oil Transfer System",
  },
];

export const projects: RiseProject[] = [
  {
    id: "PROJECT-001",
    reference: "RISE-DEMO-001",
    clientId: "CLIENT-001",
    siteId: "SITE-001",
    title: "Superior Engine 16SGTD Major Overhauling",
    serviceCategory: "Major Overhauling",
    status: "Completed",
    assetIds: ["ASSET-001"],
    sourceDocument:
      "Technical FSR MOH of Superior Engine 16SGT, CFEC Unit-C MOL Pakistan.pdf",
    description:
      "Major overhaul of the Superior Engine, including inspection, dismantling, servicing, assembly, technical verification and commissioning activities.",
  },
  {
    id: "PROJECT-002",
    reference: "RISE-DEMO-002",
    clientId: "CLIENT-002",
    siteId: "SITE-002",
    title: "GE GEMINI FS604 Compressor Major Overhauling",
    serviceCategory: "Major Overhauling",
    status: "Completed",
    assetIds: ["ASSET-002"],
    sourceDocument:
      "Technical Field Service Report MOH - GEMNI FS604.pdf",
    description:
      "Compressor overhaul involving mechanical inspection, measurements, servicing, lubrication-system verification, testing and handover.",
  },
  {
    id: "PROJECT-003",
    reference: "RISE-DEMO-003",
    clientId: "CLIENT-003",
    siteId: "SITE-003",
    title: "KAD FEC Ignition System Upgrade",
    serviceCategory: "Ignition System Upgrade",
    status: "Completed",
    assetIds: ["ASSET-003", "ASSET-004"],
    sourceDocument:
      "Technical FSR- KAD FEC -Ignition System Upgrade.pdf",
    description:
      "Ignition system upgrade involving the documented Superior engine and WH64 compressor equipment.",
  },
  {
    id: "PROJECT-004",
    reference: "RISE-DEMO-004",
    clientId: "CLIENT-003",
    siteId: "SITE-004",
    title: "C-4601 Control System Upgradation",
    serviceCategory: "Control System Upgrade",
    status: "Completed",
    assetIds: ["ASSET-005", "ASSET-006"],
    sourceDocument:
      "UEP C-4601 Technical FSR Control System Upgration.pdf",
    description:
      "Control-system upgrade covering PLC, HMI, control logic, alarms, interlocks, configuration and testing.",
  },
  {
    id: "PROJECT-005",
    reference: "RISE-DEMO-005",
    clientId: "CLIENT-001",
    siteId: "SITE-005",
    title: "Engine and Lube Oil Central Storage and Supply System",
    serviceCategory: "Storage & Supply System",
    status: "Documented",
    assetIds: ["ASSET-007", "ASSET-008", "ASSET-009"],
    sourceDocument:
      "Project Technical Report (Engine  and Lube oil Central Storage and supply system).pdf",
    description:
      "Centralised engine and compressor lube-oil storage and supply system with separate storage tanks and independent pneumatic oil pumps.",
  },
];

export const getClient = (clientId: string) =>
  clients.find((client) => client.id === clientId);

export const getSite = (siteId: string) =>
  sites.find((site) => site.id === siteId);

export const getAsset = (assetId: string) =>
  assets.find((asset) => asset.id === assetId);

export const getProject = (projectId: string) =>
  projects.find((project) => project.id === projectId);

export const getProjectAssets = (project: RiseProject) =>
  assets.filter((asset) => project.assetIds.includes(asset.id));

export const getClientProjects = (clientId: string) =>
  projects.filter((project) => project.clientId === clientId);
