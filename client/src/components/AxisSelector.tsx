import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface AxisSelectorProps {
  columns: string[];
  xAxis: string;
  yAxis: string;
  onXAxisChange: (value: string) => void;
  onYAxisChange: (value: string) => void;
}

export function AxisSelector({
  columns,
  xAxis,
  yAxis,
  onXAxisChange,
  onYAxisChange,
}: AxisSelectorProps) {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <div className="flex-1 min-w-[200px]">
        <Label htmlFor="x-axis" className="mb-2 block">
          X-Axis
        </Label>
        <Select value={xAxis} onValueChange={onXAxisChange}>
          <SelectTrigger id="x-axis" data-testid="select-x-axis">
            <SelectValue placeholder="Select X-axis column" />
          </SelectTrigger>
          <SelectContent>
            {columns.map((col) => (
              <SelectItem key={col} value={col}>
                {col}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1 min-w-[200px]">
        <Label htmlFor="y-axis" className="mb-2 block">
          Y-Axis
        </Label>
        <Select value={yAxis} onValueChange={onYAxisChange}>
          <SelectTrigger id="y-axis" data-testid="select-y-axis">
            <SelectValue placeholder="Select Y-axis column" />
          </SelectTrigger>
          <SelectContent>
            {columns.map((col) => (
              <SelectItem key={col} value={col}>
                {col}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
