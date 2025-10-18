
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FilePreview from './FilePreview';
import UploadProgress from './UploadProgress';
import { ArrowUp, ArrowDown, Plus } from 'lucide-react';

interface FileUploadStatus {
  name: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
}

interface EnhancedFileListProps {
  files: File[];
  uploading: boolean;
  fileStatuses: FileUploadStatus[];
  overallProgress: number;
  onRemoveFile: (index: number) => void;
  onReorderFile: (fromIndex: number, toIndex: number) => void;
  onClearAll: () => void;
  onUpload: (projectName: string, notes: string) => void;
  formatFileSize: (bytes: number) => string;
}

const EnhancedFileList: React.FC<EnhancedFileListProps> = ({
  files,
  uploading,
  fileStatuses,
  overallProgress,
  onRemoveFile,
  onReorderFile,
  onClearAll,
  onUpload,
  formatFileSize
}) => {
  const [projectName, setProjectName] = useState('');
  const [notes, setNotes] = useState('');

  if (files.length === 0) return null;

  const handleUpload = () => {
    onUpload(projectName || 'Untitled Project', notes);
  };

  const moveFile = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < files.length) {
      onReorderFile(index, newIndex);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Files ({files.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Project Information */}
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <Label htmlFor="project-name">Project Name</Label>
            <Input
              id="project-name"
              placeholder="Enter project name (optional)"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              disabled={uploading}
            />
          </div>
          <div>
            <Label htmlFor="project-notes">Notes & Instructions</Label>
            <Textarea
              id="project-notes"
              placeholder="Add any special instructions or notes for this project..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              disabled={uploading}
              rows={3}
            />
          </div>
        </div>

        {/* File Previews Grid */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium">Files</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={onClearAll}
              disabled={uploading}
            >
              Clear All
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
            {files.map((file, index) => (
              <div key={`${file.name}-${index}`} className="relative">
                <FilePreview
                  file={file}
                  index={index}
                  onRemove={onRemoveFile}
                  formatFileSize={formatFileSize}
                />
                
                {/* Reorder buttons */}
                {!uploading && files.length > 1 && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-6 w-6 p-0"
                      onClick={() => moveFile(index, 'up')}
                      disabled={index === 0}
                    >
                      <ArrowUp className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-6 w-6 p-0"
                      onClick={() => moveFile(index, 'down')}
                      disabled={index === files.length - 1}
                    >
                      <ArrowDown className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upload Progress */}
        {uploading && (
          <UploadProgress 
            files={fileStatuses}
            overallProgress={overallProgress}
          />
        )}
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full bg-maxkonnect-pink hover:bg-maxkonnect-pink/90"
          onClick={handleUpload}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : `Upload ${files.length} File${files.length > 1 ? 's' : ''}`}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EnhancedFileList;
