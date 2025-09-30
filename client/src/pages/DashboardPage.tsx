import { useState } from "react";
import { DashboardStats } from "@/components/DashboardStats";
import { FileUploadZone } from "@/components/FileUploadZone";
import { HistoryList, type HistoryItem } from "@/components/HistoryList";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useLocation } from "wouter";

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const [showUpload, setShowUpload] = useState(false);

  // TODO: remove mock data
  const mockHistory: HistoryItem[] = [
    {
      id: "1",
      fileName: "Sales_Data_Q1_2024.xlsx",
      uploadDate: "2 hours ago",
      chartType: "Bar Chart",
      size: "245 KB",
    },
    {
      id: "2",
      fileName: "Marketing_Analytics.xlsx",
      uploadDate: "Yesterday",
      chartType: "Line Chart",
      size: "189 KB",
    },
    {
      id: "3",
      fileName: "Revenue_Report.xlsx",
      uploadDate: "3 days ago",
      chartType: "3D Chart",
      size: "512 KB",
    },
  ];

  const handleFileSelect = (file: File) => {
    console.log("File selected:", file.name);
    // TODO: Implement file upload logic
    setLocation("/analyze");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your analytics overview
          </p>
        </div>
        <Button
          onClick={() => setShowUpload(!showUpload)}
          data-testid="button-new-upload"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Upload
        </Button>
      </div>

      <DashboardStats
        totalUploads={24}
        chartsGenerated={48}
        storageUsed="3.2 GB"
      />

      {showUpload && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Upload Excel File</h2>
          <FileUploadZone onFileSelect={handleFileSelect} />
        </div>
      )}

      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Uploads</h2>
        <HistoryList
          items={mockHistory}
          onView={(id) => {
            console.log("View:", id);
            setLocation("/analyze");
          }}
          onDownload={(id) => console.log("Download:", id)}
          onDelete={(id) => console.log("Delete:", id)}
        />
      </div>
    </div>
  );
}
