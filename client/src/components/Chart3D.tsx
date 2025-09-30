import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Settings, Rotate3d } from "lucide-react";
import { useState } from "react";

interface Chart3DProps {
  data: any[];
  title: string;
  onDownload?: () => void;
  onSettings?: () => void;
}

export function Chart3D({ data, title, onDownload, onSettings }: Chart3DProps) {
  const [rotation, setRotation] = useState({ x: 20, y: 45 });
  const [isRotating, setIsRotating] = useState(false);

  const handleRotate = () => {
    setIsRotating(true);
    setTimeout(() => {
      setRotation((prev) => ({ x: prev.x, y: (prev.y + 45) % 360 }));
      setIsRotating(false);
    }, 300);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <CardTitle>{title}</CardTitle>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRotate}
            disabled={isRotating}
            data-testid="button-rotate-3d"
          >
            <Rotate3d className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDownload}
            data-testid="button-download-3d"
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onSettings}
            data-testid="button-settings-3d"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative h-96 bg-muted/30 rounded-lg flex items-center justify-center overflow-hidden">
          <div
            className="transition-transform duration-300"
            style={{
              transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            }}
          >
            <div className="relative w-64 h-64">
              {data.slice(0, 8).map((item, index) => {
                const angle = (index / 8) * Math.PI * 2;
                const x = Math.cos(angle) * 80;
                const z = Math.sin(angle) * 80;
                const height = (item.value / Math.max(...data.map((d) => d.value))) * 150;

                return (
                  <div
                    key={index}
                    className="absolute bottom-1/2 left-1/2 origin-bottom"
                    style={{
                      transform: `translate(-50%, 0) translate3d(${x}px, ${-height / 2}px, ${z}px)`,
                      width: "40px",
                      height: `${height}px`,
                      backgroundColor: `hsl(var(--chart-${(index % 5) + 1}))`,
                      opacity: 0.8,
                      borderRadius: "4px 4px 0 0",
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <p className="text-sm text-muted-foreground">
              Interactive 3D Visualization
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Click rotate button to change perspective
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
