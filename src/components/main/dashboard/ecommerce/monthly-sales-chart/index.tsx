
"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useTheme } from "@/context/theme-context";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { monthKeys } from "./data";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MonthlySalesChart() {
  const { theme } = useTheme();

  const categories = monthKeys.map((key) =>
    key.charAt(0).toUpperCase() + key.slice(1)
  );

  const options: ApexOptions = {
    colors: ["#2563EB", "#EF4444"],

    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 300,
      toolbar: {
        show: false,
      },
      background: "transparent",
    },

    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "45%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },

    dataLabels: {
      enabled: false,
    },

    stroke: {
      show: false,
    },

    xaxis: {
      categories,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#667085",
          fontFamily: "Outfit, sans-serif",
        },
      },
    },

    yaxis: {
      min: 0,
      forceNiceScale: true,
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#667085",
          fontFamily: "Outfit, sans-serif",
        },
        formatter: (value: number) => Math.round(value).toString(),
      },
      title: {
        text: "Number of Jobs",
        style: {
          color: theme === "dark" ? "#94A3B8" : "#667085",
          fontWeight: 400,
        },
      },
    },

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

    grid: {
      borderColor: theme === "dark" ? "#1E2640" : "#F3F4F6",
      strokeDashArray: 4,
      padding: {
        left: 5,
        right: 5,
      },
    },

    fill: {
      opacity: 1,
    },

    tooltip: {
      theme: theme === "dark" ? "dark" : "light",
      y: {
        formatter: (value: number) => `${value} jobs`,
      },
    },
  };

  const series = [
    {
      name: "Work Orders Opened",
      data: [32, 40, 36, 48, 43, 52, 47, 55, 49, 58, 54, 62],
    },
    {
      name: "Work Orders Completed",
      data: [26, 34, 39, 41, 46, 48, 45, 51, 52, 55, 57, 59],
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Work Order Activity
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Monthly comparison of opened and completed work orders.
        </p>
      </div>

      <ScrollArea className="max-w-full">
        <div className="min-w-150 xl:min-w-full">
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={300}
          />
        </div>
      </ScrollArea>
    </div>
  );
}
