
import React from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface FileListProps {
  files: File[];
  uploading: boolean;
  progress: number;
  onRemoveFile: (index: number) => void;
  onClearAll: () => void;
  onUpload: () => void;
  formatFileSize: (bytes: number) => string;
}

const FileList: React.FC<FileListProps> = ({
  files,
  uploading,
  progress,
  onRemoveFile,
  onClearAll,
  onUpload,
  formatFileSize
}) => {
  if (files.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Selected Files ({files.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {files.map((file, index) => (
            <li 
              key={`${file.name}-${index}`}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
            >
              <div className="flex items-center">
                <div className="mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-maxkonnect-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="truncate">
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <button
                onClick={() => onRemoveFile(index)}
                className="text-gray-500 hover:text-red-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-4 justify-between">
        <Button 
          variant="outline" 
          onClick={onClearAll}
          disabled={uploading}
        >
          Clear All
        </Button>
        <div className="flex-1 w-full">
          {uploading && (
            <div className="mb-2">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-right mt-1">{progress}%</p>
            </div>
          )}
          <Button 
            className="w-full bg-maxkonnect-pink hover:bg-maxkonnect-pink/90"
            onClick={onUpload}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload Files"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default FileList;
