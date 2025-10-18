
import React from 'react';
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Upload, Clock } from 'lucide-react';

interface FileUploadStatus {
  name: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
}

interface UploadProgressProps {
  files: FileUploadStatus[];
  overallProgress: number;
}

const UploadProgress: React.FC<UploadProgressProps> = ({ files, overallProgress }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'uploading':
        return <Upload className="h-4 w-4 text-maxkonnect-blue animate-pulse" />;
      case 'error':
        return <div className="h-4 w-4 rounded-full bg-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'uploading':
        return 'bg-maxkonnect-blue';
      case 'error':
        return 'bg-red-500';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Overall Progress</span>
          <span className="text-sm text-gray-600">{Math.round(overallProgress)}%</span>
        </div>
        <Progress value={overallProgress} className="h-3" />
      </div>
      
      <div className="space-y-2">
        <h4 className="text-sm font-medium">File Progress</h4>
        {files.map((file, index) => (
          <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
            {getStatusIcon(file.status)}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{file.name}</p>
              {file.error && (
                <p className="text-xs text-red-500">{file.error}</p>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-20">
                <Progress 
                  value={file.progress} 
                  className={`h-2 ${getStatusColor(file.status)}`}
                />
              </div>
              <span className="text-xs text-gray-500 w-8">
                {file.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadProgress;
