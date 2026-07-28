"use client";

import { DashboardMetric } from "@/components/ui/dashboard-metric";

export function AdminDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      <DashboardMetric
        title="Users"
        value={1250}
        suffix=""
        change="+12%"
      />

      <DashboardMetric
        title="Human Twins"
        value={1248}
        suffix=""
        change="+8%"
      />

      <DashboardMetric
        title="Impact"
        value={74}
        suffix="%"
        change="+5%"
      />

      <DashboardMetric
        title="Retention"
        value={41}
        suffix="%"
        change="+2%"
      />
    </div>
  );
}

export default AdminDashboard;