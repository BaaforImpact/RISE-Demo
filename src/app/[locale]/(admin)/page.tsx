
import DemographicCard from "@/components/main/dashboard/ecommerce/demographic-card";
import EcommerceMetrics from "@/components/main/dashboard/ecommerce/metrics";
import MonthlySalesChart from "@/components/main/dashboard/ecommerce/monthly-sales-chart";
import MonthlyTarget from "@/components/main/dashboard/ecommerce/monthly-target";
import RecentOrders from "@/components/main/dashboard/ecommerce/recent-orders";
import StatisticsChart from "@/components/main/dashboard/ecommerce/statistics-chart";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operations Dashboard | RISE",
  description:
    "RISE Industrial Management Platform — monitor work orders, service requests, engineering teams and equipment performance.",
};

export default function OperationsDashboard() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Operational Metrics and Work Order Activity */}
      <div className="col-span-12 space-y-6 xl:col-span-7">
        <EcommerceMetrics />
        <MonthlySalesChart />
      </div>

      {/* Operational Performance */}
      <div className="col-span-12 xl:col-span-5">
        <MonthlyTarget />
      </div>

      {/* Work Order Trends */}
      <div className="col-span-12">
        <StatisticsChart />
      </div>

      {/* Equipment Health */}
      <div className="col-span-12 xl:col-span-5">
        <DemographicCard />
      </div>

      {/* Recent Work Orders */}
      <div className="col-span-12 xl:col-span-7">
        <RecentOrders />
      </div>
    </div>
  );
}
