"use client";

import { useTheme } from "@/context/theme-context";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const performanceData = [
  {
    name: "Completed",
    data: [52, 11],
  },
  {
    name: "In Progress",
    data: [2, 0],
  },
  {
    name: "Pending",
    data: [4, 2],
  },
  {
    name: "Upcoming",
    data: [0, 3],
  },
];

export default function StatisticsChart() {
  const { theme } = useTheme();

  const options: ApexOptions = {
    colors: ["#16A34A", "#2563EB", "#F59E0B", "#8B5CF6"],

    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 340,
      type: "bar",
      stacked: true,
      toolbar: {
        show: false,
      },
      background: "transparent",
    },

    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "38%",
        borderRadius: 4,
      },
    },

    dataLabels: {
      enabled: false,
    },

    stroke: {
      width: 1,
      colors: [theme === "dark" ? "#111827" : "#FFFFFF"],
    },

    xaxis: {
      categories: ["2025 Actual", "2026 Outlook"],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#667085",
        },
      },
    },

    yaxis: {
      min: 0,
      forceNiceScale: true,
      title: {
        text: "Number of projects",
        style: {
          color: theme === "dark" ? "#94A3B8" : "#667085",
          fontWeight: 400,
        },
      },
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#667085",
        },
        formatter: (value: number) => Math.round(value).toString(),
      },
    },

    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      labels: {
        colors: theme === "dark" ? "#D1D5DB" : "#364153",
      },
      markers: {
        size: 5,
      },
    },

    grid: {
      borderColor: theme === "dark" ? "#1E2640" : "#F3F4F6",
      strokeDashArray: 4,
    },

    tooltip: {
      theme: theme === "dark" ? "dark" : "light",
      y: {
        formatter: (value: number) => `${value} projects`,
      },
    },
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Annual Project Performance
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Historical 2025 results compared with the company profile's
          2026 outlook.
        </p>
      </div>

      <div className="custom-scrollbar max-w-full overflow-x-auto">
        <div className="min-w-[320px]">
          <ReactApexChart
            options={options}
            series={performanceData}
            type="bar"
            height={340}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-gray-100 pt-4 text-xs text-gray-500 sm:grid-cols-2 dark:border-gray-800 dark:text-gray-400">
        <p>
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            2025:
          </span>{" "}
          58 total · 52 completed · 2 in progress · 4 pending
        </p>

        <p>
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            2026 outlook:
          </span>{" "}
          16 total · 11 completed · 0 in progress · 2 pending · 3 upcoming
        </p>
      </div>

      <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
        Source: R.I.S.E. company profile. These are profile figures,
        not live dashboard transactions.
      </p>
    </div>
  );
}
