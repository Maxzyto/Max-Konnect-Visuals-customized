
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";

interface ImageViewerProps {
  isOpen: boolean;
  onClose: () => void;
  fileName: string;
  fileUrl: string;
  fileType: string;
  onDownload: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({
  isOpen,
  onClose,
  fileName,
  fileUrl,
  fileType,
  onDownload
}) => {
  const isImage = fileType?.startsWith('image/');
  const isPdf = fileType === 'application/pdf';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="truncate flex-1 mr-4">{fileName}</DialogTitle>
          <div className="flex gap-2">
            <Button size="sm" onClick={onDownload} className="bg-maxkonnect-blue hover:bg-maxkonnect-blue/90">
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
            <Button size="sm" variant="outline" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-auto">
          {isImage && (
            <div className="flex justify-center p-4">
              <img
                src={fileUrl}
                alt={fileName}
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-lg"
                loading="lazy"
              />
            </div>
          )}
          
          {isPdf && (
            <div className="w-full h-[70vh]">
              <iframe
                src={`${fileUrl}#toolbar=1`}
                width="100%"
                height="100%"
                className="border rounded-lg"
                title={fileName}
              />
            </div>
          )}
          
          {!isImage && !isPdf && (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <div className="text-6xl mb-4">📄</div>
              <h3 className="text-lg font-semibold mb-2">Preview not available</h3>
              <p className="text-gray-600 mb-4">
                This file type cannot be previewed in the browser.
              </p>
              <Button onClick={onDownload} className="bg-maxkonnect-pink hover:bg-maxkonnect-pink/90">
                <Download className="h-4 w-4 mr-2" />
                Download to view
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImageViewer;
