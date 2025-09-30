import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileSpreadsheet, BarChart3, Database, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
}

function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" data-testid={`stat-${title.toLowerCase().replace(/\s/g, '-')}`}>
          {value}
        </div>
        {trend && (
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

interface DashboardStatsProps {
  totalUploads: number;
  chartsGenerated: number;
  storageUsed: string;
}

export function DashboardStats({ totalUploads, chartsGenerated, storageUsed }: DashboardStatsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <StatCard
        title="Total Uploads"
        value={totalUploads}
        icon={<FileSpreadsheet className="h-4 w-4" />}
        trend="+12% from last month"
      />
      <StatCard
        title="Charts Generated"
        value={chartsGenerated}
        icon={<BarChart3 className="h-4 w-4" />}
        trend="+8% from last month"
      />
      <StatCard
        title="Storage Used"
        value={storageUsed}
        icon={<Database className="h-4 w-4" />}
      />
    </div>
  );
}
