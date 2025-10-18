import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { UploadCloud, X } from 'lucide-react';
import { supabase } from "@/integrations/supabase/client";
import MainLayout from "@/layouts/MainLayout";
import FilePreview from "@/components/upload/FilePreview";

const Upload = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    description: ""
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setSelectedFiles(prevFiles => [...prevFiles, ...acceptedFiles]);
  }, []);

  const {getRootProps, getInputProps, isDragActive} = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.svg'],
      'application/pdf': ['.pdf'],
      'video/*': ['.mp4', '.mov', '.avi', '.wmv'],
      'audio/*': ['.mp3', '.wav', '.ogg', '.flac'],
      'text/*': ['.txt', '.csv', '.xml', '.json'],
      'application/msword': ['.doc', '.docx'],
      'application/vnd.ms-excel': ['.xls', '.xlsx'],
      'application/vnd.ms-powerpoint': ['.ppt', '.pptx'],
    },
    maxSize: 25000000, // 25MB
  });

  const handleRemoveFile = (indexToRemove: number) => {
    setSelectedFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one file to upload.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.title.trim()) {
      toast({
        title: "Title required",
        description: "Please enter a title for your upload.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    const uploadPromises = selectedFiles.map(async (file, index) => {
      try {
        const fileExt = file.name.split('.').pop();
        const filePath = `uploads/${formData.title.replace(/\s+/g, '_')}_${Date.now()}_${index}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('uploads')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error(`Upload failed for ${file.name}:`, uploadError);
          setUploadErrors(prev => [...prev, `${file.name}: ${uploadError.message}`]);
          throw uploadError;
        }

        const { error: dbError } = await supabase
          .from('uploaded_files')
          .insert({
            file_name: file.name,
            file_path: filePath,
            file_size: file.size,
            file_type: file.type,
          });

        if (dbError) {
          console.error(`Database entry failed for ${file.name}:`, dbError);
          setUploadErrors(prev => [...prev, `${file.name}: ${dbError.message}`]);
          throw dbError;
        }
      } catch (error: any) {
        console.error(`Upload failed for ${file.name}:`, error);
        setUploadErrors(prev => [...prev, `${file.name}: ${error.message}`]);
        throw error;
      }
    });

    try {
      await Promise.all(uploadPromises);
      
      toast({
        title: "Upload successful!",
        description: (
          <div className="space-y-2">
            <p>All files have been uploaded successfully.</p>
            <p className="text-sm">
              <button 
                onClick={() => navigate('/messages')}
                className="text-maxkonnect-pink hover:underline"
              >
                View your message history →
              </button>
            </p>
          </div>
        ),
      });

      setSelectedFiles([]);
      setUploadErrors([]);
      setFormData({
        title: "",
        description: ""
      });
    } catch (error) {
      console.error('Upload process failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <MainLayout>
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Upload Files</h1>
          <p className="text-xl">Share your files with Max Konnect Visual</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>File Upload Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                {/* Dropzone */}
                <div {...getRootProps()} className={`dropzone ${isDragActive ? 'dropzone--active' : ''}`}>
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center justify-center py-8">
                    <UploadCloud className="h-10 w-10 text-gray-400 mb-2" />
                    <p className="text-gray-500">
                      {isDragActive ? "Drop the files here..." : "Drag 'n' drop some files here, or click to select files"}
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      (Max. 25MB per file)
                    </p>
                  </div>
                </div>

                {/* Selected Files Preview */}
                {selectedFiles.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {selectedFiles.map((file, index) => (
                      <FilePreview
                        key={index}
                        file={file}
                        index={index}
                        onRemove={handleRemoveFile}
                        formatFileSize={formatFileSize}
                      />
                    ))}
                  </div>
                )}

                {/* Upload Errors */}
                {uploadErrors.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-red-500 font-semibold">Upload Errors:</h4>
                    <ul className="list-disc pl-5">
                      {uploadErrors.map((error, index) => (
                        <li key={index} className="text-red-500 text-sm">{error}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button 
                  type="button" 
                  className="w-full bg-maxkonnect-pink hover:bg-maxkonnect-pink/90"
                  onClick={handleUpload}
                  disabled={uploading}
                >
                  {uploading ? "Uploading..." : "Upload Files"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
};

export default Upload;
