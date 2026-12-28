
import {
  CalendarIcon,
  LayoutGridIcon,
} from "@/icons";

import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    icon: <LayoutGridIcon className="size-6" />,
    key: "dashboard",
    label: "Dashboard",
    subItems: [
      {
        key: "overview",
        label: "Operations Overview",
        path: "/",
      },
    ],
  },
  {
    icon: <CalendarIcon className="size-6" />,
    key: "masterData",
    label: "Master Data",
    subItems: [
      {
        key: "clients",
        label: "Clients",
        path: "/clients",

      },
      {
        key: "sites",
        label: "Sites",
        path: "/sites",

      },
      {
        key: "equipment",
        label: "Equipment Register",
        path: "/equipment",

      },
      {
        key: "equipmentHistory",
        label: "Equipment History",
        path: "/equipment-history",

      },
    ],
  },
  {
    icon: <CalendarIcon className="size-6" />,
    key: "fieldService",
    label: "Service Operations",
    subItems: [
      {
        key: "serviceRequests",
        label: "Service Requests",
        path: "/service-requests",
      },
      {
        key: "workOrders",
        label: "Work Orders",
        path: "/work-orders",
      },
      {
        key: "assignments",
        label: "Engineer Assignment",
        path: "/engineer-assignment",
      },
      {
        key: "fieldServiceReports",
        label: "Field Service Reports",
        path: "/field-service",
      },
      {
        key: "jobClosure",
        label: "Job Closure & Costing",
        path: "/job-closure",
      },
    ],
  },
];

export const othersItems: NavItem[] = [];

export const supportItems: NavItem[] = [];
