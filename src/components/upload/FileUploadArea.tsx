
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FileUploadAreaProps {
  dragActive: boolean;
  onDrag: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FileUploadArea: React.FC<FileUploadAreaProps> = ({
  dragActive,
  onDrag,
  onDrop,
  onFileChange
}) => {
  const handleButtonClick = () => {
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Your Files</CardTitle>
        <CardDescription>
          Drag and drop your files here or click to browse
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center ${
            dragActive ? "border-maxkonnect-pink bg-maxkonnect-pink/5" : "border-gray-300"
          }`}
          onDragEnter={onDrag}
          onDragLeave={onDrag}
          onDragOver={onDrag}
          onDrop={onDrop}
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-12 w-12 text-gray-400"
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" 
              />
            </svg>
            <div className="text-gray-600">
              <p className="font-medium">Drag & drop your files here</p>
              <p className="text-sm mt-1">Or click to browse files</p>
            </div>
            <input
              type="file"
              multiple
              onChange={onFileChange}
              className="hidden"
              id="file-upload"
              accept=".pdf,.ai,.psd,.indd,.jpg,.jpeg,.png,.tiff,.tif"
            />
            <Button 
              type="button" 
              className="bg-maxkonnect-blue hover:bg-maxkonnect-blue/90"
              onClick={handleButtonClick}
            >
              Select Files
            </Button>
            <p className="text-xs text-gray-500">
              Supported formats: PDF, AI, PSD, INDD, JPG, PNG, TIFF
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FileUploadArea;
