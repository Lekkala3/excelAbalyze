import { useState } from "react";
import { AxisSelector } from "@/components/AxisSelector";
import { Chart2D, type ChartType } from "@/components/Chart2D";
import { Chart3D } from "@/components/Chart3D";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export default function AnalyzePage() {
  const [xAxis, setXAxis] = useState("month");
  const [yAxis, setYAxis] = useState("revenue");
  const [chartType, setChartType] = useState<ChartType>("bar");

  // TODO: remove mock data
  const columns = ["month", "revenue", "expenses", "profit", "growth"];
  const mockData = [
    { month: "Jan", revenue: 4000, expenses: 2400, profit: 1600, growth: 12 },
    { month: "Feb", revenue: 3000, expenses: 1398, profit: 1602, growth: 8 },
    { month: "Mar", revenue: 5000, expenses: 2800, profit: 2200, growth: 15 },
    { month: "Apr", revenue: 4500, expenses: 2200, profit: 2300, growth: 10 },
    { month: "May", revenue: 6000, expenses: 3200, profit: 2800, growth: 18 },
    { month: "Jun", revenue: 5500, expenses: 3000, profit: 2500, growth: 14 },
  ];

  const mock3DData = [
    { label: "Q1", value: 4000 },
    { label: "Q2", value: 3000 },
    { label: "Q3", value: 5000 },
    { label: "Q4", value: 4500 },
    { label: "Q1", value: 6000 },
    { label: "Q2", value: 5500 },
    { label: "Q3", value: 7000 },
    { label: "Q4", value: 6500 },
  ];

  const handleDownload = () => {
    console.log("Download chart");
    // TODO: Implement chart download (PNG/PDF)
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Data Analysis</h1>
        <p className="text-muted-foreground mt-1">
          Visualize and analyze your Excel data
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Select Data Columns</CardTitle>
            <Badge variant="secondary">Sales_Data_Q1_2024.xlsx</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <AxisSelector
            columns={columns}
            xAxis={xAxis}
            yAxis={yAxis}
            onXAxisChange={setXAxis}
            onYAxisChange={setYAxis}
          />
        </CardContent>
      </Card>

      <Tabs defaultValue="2d" className="space-y-4">
        <TabsList>
          <TabsTrigger value="2d" data-testid="tab-2d">
            2D Charts
          </TabsTrigger>
          <TabsTrigger value="3d" data-testid="tab-3d">
            3D Visualization
          </TabsTrigger>
          <TabsTrigger value="ai" data-testid="tab-ai">
            <Sparkles className="mr-2 h-4 w-4" />
            AI Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="2d" className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Button
              variant={chartType === "bar" ? "default" : "outline"}
              onClick={() => setChartType("bar")}
              data-testid="button-chart-bar"
            >
              Bar Chart
            </Button>
            <Button
              variant={chartType === "line" ? "default" : "outline"}
              onClick={() => setChartType("line")}
              data-testid="button-chart-line"
            >
              Line Chart
            </Button>
            <Button
              variant={chartType === "pie" ? "default" : "outline"}
              onClick={() => setChartType("pie")}
              data-testid="button-chart-pie"
            >
              Pie Chart
            </Button>
          </div>
          <Chart2D
            data={mockData}
            xKey={xAxis}
            yKey={yAxis}
            chartType={chartType}
            title={`${yAxis} by ${xAxis}`}
            onDownload={handleDownload}
          />
        </TabsContent>

        <TabsContent value="3d">
          <Chart3D
            data={mock3DData}
            title="3D Data Visualization"
            onDownload={handleDownload}
          />
        </TabsContent>

        <TabsContent value="ai">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI-Generated Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-2">Key Findings</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    • Revenue shows strong growth trend with 18% increase in May
                  </li>
                  <li>
                    • Expenses remain relatively stable, indicating good cost
                    control
                  </li>
                  <li>
                    • Profit margin improved from 40% to 47% over the period
                  </li>
                  <li>
                    • March and May show peak performance periods
                  </li>
                </ul>
              </div>
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">
                  Recommendations
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    • Continue current strategies that drove May's 18% growth
                  </li>
                  <li>
                    • Investigate factors behind February's lower performance
                  </li>
                  <li>
                    • Consider scaling operations to maintain growth momentum
                  </li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground italic">
                Note: These insights are AI-generated based on your data patterns
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
