
"use client";

import { useTheme } from "@/context/theme-context";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import CardHeader from "./card-header";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const workOrderData = [
  {
    name: "Work Orders Created",
    data: [32, 40, 36, 48, 43, 52, 47, 55, 49, 58, 54, 62],
  },
  {
    name: "Work Orders Completed",
    data: [26, 34, 39, 41, 46, 48, 45, 51, 52, 55, 57, 59],
  },
  {
    name: "Work Orders Pending",
    data: [12, 15, 13, 18, 16, 20, 17, 19, 16, 21, 18, 22],
  },
];

export default function StatisticsChart() {
  const { theme } = useTheme();

  const colors = ["#2563EB", "#16A34A", "#EF4444"];

  const series = useMemo(() => workOrderData, []);

  const options: ApexOptions = useMemo(
    () => ({
      legend: {
        show: true,
        position: "top",
        horizontalAlign: "left",
        fontFamily: "Outfit, sans-serif",
        labels: {
          colors: theme === "dark" ? "#D1D5DB" : "#364153",
        },
        markers: {
          size: 5,
        },
      },

      colors,

      chart: {
        fontFamily: "Outfit, sans-serif",
        height: 310,
        type: "area",
        toolbar: {
          show: false,
        },
        background: "transparent",
      },

      stroke: {
        curve: "smooth",
        width: 2,
      },

      fill: {
        type: "gradient",
        gradient: {
          opacityFrom: 0.25,
          opacityTo: 0.02,
        },
      },

      markers: {
        size: 0,
        strokeColors: "#fff",
        strokeWidth: 2,
        hover: {
          size: 5,
        },
      },

      grid: {
        borderColor: theme === "dark" ? "#1E2640" : "#F3F4F6",
        strokeDashArray: 4,
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: true,
          },
        },
      },

      dataLabels: {
        enabled: false,
      },

      tooltip: {
        theme: theme === "dark" ? "dark" : "light",
        shared: true,
        intersect: false,
        y: {
          formatter: (value: number) => `${value} work orders`,
        },
      },

      xaxis: {
        type: "category",
        categories: months,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          style: {
            fontSize: "12px",
            fontFamily: "Outfit, sans-serif",
            colors: theme === "dark" ? "#94A3B8" : "#6B7280",
          },
        },
      },

      yaxis: {
        min: 0,
        forceNiceScale: true,
        labels: {
          formatter: (value: number) => Math.round(value).toString(),
          style: {
            fontSize: "12px",
            fontFamily: "Outfit, sans-serif",
            colors: theme === "dark" ? "#94A3B8" : "#6B7280",
          },
        },
      },
    }),
    [theme],
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Work Order Trends
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Monthly overview of work order creation, completion and pending jobs.
        </p>
      </div>

      <div className="custom-scrollbar max-w-full overflow-x-auto">
        <div className="min-w-150 xl:min-w-full">
          <ReactApexChart
            options={options}
            series={series}
            type="area"
            height={310}
          />
        </div>
      </div>
    </div>
  );
}
