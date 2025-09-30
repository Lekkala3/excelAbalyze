import { HistoryList } from "../HistoryList";

export default function HistoryListExample() {
  const mockItems = [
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

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <HistoryList
        items={mockItems}
        onView={(id) => console.log("View:", id)}
        onDownload={(id) => console.log("Download:", id)}
        onDelete={(id) => console.log("Delete:", id)}
      />
    </div>
  );
}
