import { Chart2D } from "../Chart2D";

export default function Chart2DExample() {
  const mockData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 5000 },
    { month: "Apr", revenue: 4500 },
    { month: "May", revenue: 6000 },
    { month: "Jun", revenue: 5500 },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <Chart2D
        data={mockData}
        xKey="month"
        yKey="revenue"
        chartType="bar"
        title="Monthly Revenue - Bar Chart"
        onDownload={() => console.log("Download chart")}
        onSettings={() => console.log("Chart settings")}
        onFullscreen={() => console.log("Fullscreen")}
      />
      <Chart2D
        data={mockData}
        xKey="month"
        yKey="revenue"
        chartType="line"
        title="Monthly Revenue - Line Chart"
        onDownload={() => console.log("Download chart")}
      />
    </div>
  );
}
