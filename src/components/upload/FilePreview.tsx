
import React from 'react';
import { X, File, Image, FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface FilePreviewProps {
  file: File;
  index: number;
  onRemove: (index: number) => void;
  formatFileSize: (bytes: number) => string;
}

const FilePreview: React.FC<FilePreviewProps> = ({ file, index, onRemove, formatFileSize }) => {
  const isImage = file.type.startsWith('image/');
  const isPdf = file.type === 'application/pdf';
  
  const getFileIcon = () => {
    if (isImage) return <Image className="h-8 w-8 text-maxkonnect-pink" />;
    if (isPdf) return <FileText className="h-8 w-8 text-red-500" />;
    return <File className="h-8 w-8 text-gray-500" />;
  };

  return (
    <div className="relative group bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-maxkonnect-pink transition-colors">
      <Button
        size="sm"
        variant="destructive"
        className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => onRemove(index)}
      >
        <X className="h-3 w-3" />
      </Button>
      
      <div className="flex flex-col items-center text-center space-y-2">
        {isImage ? (
          <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="w-full h-full object-cover"
              onLoad={(e) => URL.revokeObjectURL((e.target as HTMLImageElement).src)}
            />
          </div>
        ) : (
          <div className="w-16 h-16 flex items-center justify-center bg-gray-50 rounded-lg">
            {getFileIcon()}
          </div>
        )}
        
        <div className="w-full">
          <p className="text-sm font-medium truncate" title={file.name}>
            {file.name}
          </p>
          <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
        </div>
      </div>
    </div>
  );
};

export default FilePreview;
