import { Chart3D } from "../Chart3D";

export default function Chart3DExample() {
  const mockData = [
    { label: "Q1", value: 4000 },
    { label: "Q2", value: 3000 },
    { label: "Q3", value: 5000 },
    { label: "Q4", value: 4500 },
    { label: "Q1", value: 6000 },
    { label: "Q2", value: 5500 },
    { label: "Q3", value: 7000 },
    { label: "Q4", value: 6500 },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Chart3D
        data={mockData}
        title="Quarterly Performance - 3D View"
        onDownload={() => console.log("Download 3D chart")}
        onSettings={() => console.log("3D settings")}
      />
    </div>
  );
}
