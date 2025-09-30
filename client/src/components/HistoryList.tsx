import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileSpreadsheet, Download, Eye, Trash2, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface HistoryItem {
  id: string;
  fileName: string;
  uploadDate: string;
  chartType: string;
  size: string;
}

interface HistoryListProps {
  items: HistoryItem[];
  onView: (id: string) => void;
  onDownload: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HistoryList({ items, onView, onDownload, onDelete }: HistoryListProps) {
  if (items.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center">
          <FileSpreadsheet className="h-16 w-16 mx-auto text-muted-foreground opacity-50" />
          <h3 className="mt-4 text-lg font-semibold">No files uploaded yet</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Upload your first Excel file to get started with data visualization
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id} className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center">
                    <FileSpreadsheet className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate" data-testid={`file-${item.id}`}>
                    {item.fileName}
                  </p>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                    <span>{item.uploadDate}</span>
                    <span>•</span>
                    <span>{item.chartType}</span>
                    <span>•</span>
                    <span>{item.size}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onView(item.id)}
                  data-testid={`button-view-${item.id}`}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDownload(item.id)}
                  data-testid={`button-download-${item.id}`}
                >
                  <Download className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" data-testid={`button-more-${item.id}`}>
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onDelete(item.id)} data-testid={`menu-delete-${item.id}`}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
