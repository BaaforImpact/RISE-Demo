"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useTheme } from "@/context/theme-context";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

import { projects } from "@/components/main/shared/rise-data";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MonthlySalesChart() {
  const { theme } = useTheme();

  const categoryCounts = projects.reduce<Record<string, number>>(
    (counts, project) => {
      counts[project.serviceCategory] =
        (counts[project.serviceCategory] ?? 0) + 1;

      return counts;
    },
    {},
  );

  const categories = Object.keys(categoryCounts);
  const values = categories.map((category) => categoryCounts[category]);

  const options: ApexOptions = {
    colors: ["#2563EB"],

    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 320,
      toolbar: {
        show: false,
      },
      background: "transparent",
    },

    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "55%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },

    dataLabels: {
      enabled: true,
      style: {
        fontSize: "11px",
        colors: ["#FFFFFF"],
      },
    },

    xaxis: {
      categories,
      min: 0,
      tickAmount: Math.max(1, projects.length),
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#667085",
          fontFamily: "Outfit, sans-serif",
        },
        formatter: (value: string) => Math.round(Number(value)).toString(),
      },
      title: {
        text: "Number of documented projects",
        style: {
          color: theme === "dark" ? "#94A3B8" : "#667085",
          fontWeight: 400,
        },
      },
    },

    yaxis: {
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#667085",
          fontFamily: "Outfit, sans-serif",
        },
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

    legend: {
      show: false,
    },
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Projects by Service Category
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Breakdown of projects documented in the shared R.I.S.E. dataset.
        </p>
      </div>

      <ScrollArea className="max-w-full">
        <div className="min-w-[320px]">
          <ReactApexChart
            options={options}
            series={[
              {
                name: "Projects",
                data: values,
              },
            ]}
            type="bar"
            height={Math.max(260, categories.length * 58)}
          />
        </div>
      </ScrollArea>
    </div>
  );
}
