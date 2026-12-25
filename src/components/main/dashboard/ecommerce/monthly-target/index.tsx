
"use client";

import { useTheme } from "@/context/theme-context";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import CardHeader from "./card-header";
import MonthlyStats from "./monthly-stats";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MonthlyTarget() {
  const { theme } = useTheme();

  const series = [75.55];

  const options: ApexOptions = {
    colors: ["#2563EB"],

    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 330,
      sparkline: {
        enabled: true,
      },
    },

    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        hollow: {
          size: "80%",
        },
        track: {
          background: theme === "dark" ? "#1E2640" : "#E4E7EC",
          strokeWidth: "100%",
          margin: 5,
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            fontSize: "36px",
            fontWeight: "600",
            offsetY: -35,
            color: theme === "dark" ? "#FFFFFF" : "#1D2939",
            formatter: (val: number) => `${val.toFixed(1)}%`,
          },
        },
      },
    },

    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#1D4ED8"],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#60A5FA",
            opacity: 1,
          },
          {
            offset: 100,
            color: "#1D4ED8",
            opacity: 1,
          },
        ],
      },
    },

    stroke: {
      lineCap: "round",
    },

    labels: ["Performance"],
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/3">
      <div className="shadow-default flex flex-1 flex-col justify-between rounded-2xl bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-11 dark:bg-gray-900">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Operational Performance
          </h3>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Monthly work order completion target.
          </p>
        </div>

        <div>
          <div className="relative">
            <div className="max-h-45 overflow-hidden" id="chartDarkStyle">
              <ReactApexChart
                options={options}
                series={series}
                type="radialBar"
                height={330}
              />
            </div>

            <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              +10% vs last month
            </span>
          </div>

          <p className="mx-auto mt-4.5 w-full max-w-95 text-center text-sm text-gray-500 sm:text-base dark:text-gray-400">
            124 of 164 work orders completed this month.
          </p>
        </div>
      </div>

      <MonthlyStats />
    </div>
  );
}
