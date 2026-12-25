import type { ServiceRequest } from "./data";

export const priorityStyles: Record<ServiceRequest["priority"], string> = {
    Critical: "bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400",
    High: "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
    Medium: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
    Low: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

export const statusStyles: Record<ServiceRequest["status"], string> = {
    New: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
    "Under Review": "bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400",
    Approved: "bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-400",
    Rejected: "bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400",
};
