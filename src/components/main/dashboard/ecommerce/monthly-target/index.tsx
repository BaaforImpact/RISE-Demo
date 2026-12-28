"use client";

import { useTheme } from "@/context/theme-context";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

import { projects } from "@/components/main/shared/rise-data";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MonthlyTarget() {
  const { theme } = useTheme();

  const completed = projects.filter(
    (project) => project.status === "Completed",
  ).length;

  const percentage =
    projects.length > 0
      ? Math.round((completed / projects.length) * 100)
      : 0;

  const options: ApexOptions = {
    colors: ["#2563EB"],

    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 300,
      sparkline: {
        enabled: true,
      },
    },

    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        hollow: {
          size: "72%",
        },
        track: {
          background: theme === "dark" ? "#1E2640" : "#E4E7EC",
          strokeWidth: "100%",
          margin: 5,
        },
        dataLabels: {
          name: {
            show: true,
            offsetY: 20,
            fontSize: "13px",
            color: theme === "dark" ? "#94A3B8" : "#667085",
          },
          value: {
            fontSize: "36px",
            fontWeight: "600",
            offsetY: -18,
            color: theme === "dark" ? "#FFFFFF" : "#1D2939",
            formatter: (value: number) => `${Math.round(value)}%`,
          },
        },
      },
    },

    stroke: {
      lineCap: "round",
    },

    labels: ["Marked completed"],
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/3">
      <div className="flex flex-1 flex-col rounded-2xl bg-white px-5 py-5 shadow-default sm:px-6 sm:py-6 dark:bg-gray-900">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Project Completion
          </h3>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Status distribution in the documented project dataset.
          </p>
        </div>

        <div className="relative">
          <ReactApexChart
            options={options}
            series={[percentage]}
            type="radialBar"
            height={280}
          />
        </div>

        <p className="mx-auto mt-1 max-w-72 text-center text-sm text-gray-500 dark:text-gray-400">
          {completed} of {projects.length} documented projects are marked
          completed.
        </p>

        <p className="mt-3 text-center text-xs text-gray-400 dark:text-gray-500">
          One additional project is documented without a confirmed
          completion status.
        </p>
      </div>

      <div className="px-5 py-4 text-center text-xs text-gray-500 dark:text-gray-400">
        Based on the current demo project register
      </div>
    </div>
  );
}
