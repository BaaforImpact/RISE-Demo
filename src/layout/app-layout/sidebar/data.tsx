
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
    key: "fieldService",
    label: "Field Service",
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

  /*
   * Temporarily disabled for the six-screen RISE demo:
   *
   * Equipment & Assets
   * Maintenance & Reliability
   * Workforce
   * Projects & EPCC
   * Inventory & Procurement
   */
];

export const othersItems: NavItem[] = [
  /*
   * Temporarily disabled:
   *
   * Commercial & Finance
   * Reports & Analytics
   * Industrial Intelligence
   */
];

export const supportItems: NavItem[] = [
  /*
   * Temporarily disabled:
   *
   * Administration
   */
];
