import { useState } from "react";
import { AxisSelector } from "../AxisSelector";

export default function AxisSelectorExample() {
  const [xAxis, setXAxis] = useState("Month");
  const [yAxis, setYAxis] = useState("Revenue");

  const columns = ["Month", "Revenue", "Expenses", "Profit", "Growth %"];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <AxisSelector
        columns={columns}
        xAxis={xAxis}
        yAxis={yAxis}
        onXAxisChange={setXAxis}
        onYAxisChange={setYAxis}
      />
    </div>
  );
}
