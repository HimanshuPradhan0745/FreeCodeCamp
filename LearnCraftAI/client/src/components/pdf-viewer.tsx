import { useState } from "react";
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PdfViewerProps {
  file: File;
  onClose: () => void;
}

export function PdfViewer({ file, onClose }: PdfViewerProps) {
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(1);
  const totalPages = 1; // Placeholder - would be dynamic with actual PDF.js

  const pdfUrl = URL.createObjectURL(file);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = pdfUrl;
    a.download = file.name;
    a.click();
  };

  return (
    <Card className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 p-3 border-b">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <p className="text-sm font-medium truncate" data-testid="pdf-filename">
            {file.name}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setZoom(Math.max(50, zoom - 25))}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-xs text-muted-foreground px-2">{zoom}%</span>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setZoom(Math.min(200, zoom + 25))}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <div className="w-px h-6 bg-border mx-1" />
          <Button
            size="icon"
            variant="ghost"
            onClick={handleDownload}
            data-testid="button-download-pdf"
          >
            <Download className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            data-testid="button-close-pdf"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-muted/30 p-4">
        <div className="mx-auto" style={{ width: `${zoom}%` }}>
          <iframe
            src={pdfUrl}
            className="w-full h-[800px] border-0 rounded"
            title={file.name}
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 p-3 border-t">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setPage(Math.max(1, page - 1))}
          disabled={page === 1}
          data-testid="button-prev-page"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </span>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setPage(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          data-testid="button-next-page"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}
