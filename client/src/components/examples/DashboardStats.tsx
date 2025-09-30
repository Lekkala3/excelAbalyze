import { DashboardStats } from "../DashboardStats";

export default function DashboardStatsExample() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <DashboardStats
        totalUploads={24}
        chartsGenerated={48}
        storageUsed="3.2 GB"
      />
    </div>
  );
}
