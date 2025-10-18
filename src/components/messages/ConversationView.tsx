
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  User, 
  UserCheck, 
  Calendar, 
  Image, 
  Download, 
  FileText,
  Eye,
  X
} from "lucide-react";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface MessageConversation {
  id: string;
  original_message: {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    created_at: string;
  };
  reply_message: string | null;
  reply_sent_at: string | null;
  admin_id: string | null;
  attachments?: MessageAttachment[];
}

interface MessageAttachment {
  id: string;
  file_name: string;
  file_path: string;
  file_type: string | null;
  file_size: number | null;
  uploaded_at: string;
}

interface ConversationViewProps {
  conversation: MessageConversation;
}

const ConversationView: React.FC<ConversationViewProps> = ({ conversation }) => {
  const { toast } = useToast();
  const [viewingAttachment, setViewingAttachment] = useState<MessageAttachment | null>(null);
  const [attachmentUrl, setAttachmentUrl] = useState<string>("");
  const [showImageViewer, setShowImageViewer] = useState(false);

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMMM dd, yyyy \'at\' HH:mm');
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string | null) => {
    if (fileType?.startsWith('image/')) return <Image className="h-4 w-4 text-blue-500" />;
    return <FileText className="h-4 w-4 text-gray-500" />;
  };

  const viewAttachment = async (attachment: MessageAttachment) => {
    try {
      const { data, error } = await supabase.storage
        .from('uploads')
        .createSignedUrl(attachment.file_path, 60 * 60); // 1 hour expiry

      if (error) throw error;

      setViewingAttachment(attachment);
      setAttachmentUrl(data.signedUrl);
      setShowImageViewer(true);
    } catch (error: any) {
      toast({
        title: "Error viewing file",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const downloadAttachment = async (attachment: MessageAttachment) => {
    try {
      const { data, error } = await supabase.storage
        .from('uploads')
        .download(attachment.file_path);

      if (error) throw error;

      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = attachment.file_name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "File downloaded",
        description: `${attachment.file_name} has been downloaded`,
      });
    } catch (error: any) {
      toast({
        title: "Error downloading file",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-maxkonnect-pink/10 to-maxkonnect-blue/10">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <User className="h-5 w-5 text-maxkonnect-pink" />
              Conversation Details
            </span>
            <Badge variant={conversation.reply_message ? "default" : "secondary"}>
              {conversation.reply_message ? "Replied" : "Pending Reply"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Original Message */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarFallback className="bg-maxkonnect-pink text-white">
                  {conversation.original_message.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{conversation.original_message.name}</h3>
                    <p className="text-sm text-gray-600">{conversation.original_message.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(conversation.original_message.created_at)}
                    </p>
                  </div>
                </div>
                
                {conversation.original_message.subject && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">Subject:</p>
                    <p className="text-sm">{conversation.original_message.subject}</p>
                  </div>
                )}
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {conversation.original_message.message}
                  </p>
                </div>

                {/* Attachments */}
                {conversation.attachments && conversation.attachments.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Attachments:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {conversation.attachments.map((attachment) => (
                        <div
                          key={attachment.id}
                          className="flex items-center justify-between p-3 bg-white border rounded-lg hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            {getFileIcon(attachment.file_type)}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate" title={attachment.file_name}>
                                {attachment.file_name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {formatFileSize(attachment.file_size)}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => viewAttachment(attachment)}
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => downloadAttachment(attachment)}
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Admin Reply */}
          {conversation.reply_message && (
            <div className="border-t pt-6">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback className="bg-maxkonnect-blue text-white">
                    <UserCheck className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Max Konnect Visual Team</h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(conversation.reply_sent_at!)}
                    </p>
                  </div>
                  <div className="bg-maxkonnect-blue/5 border-l-4 border-maxkonnect-blue rounded-lg p-4">
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {conversation.reply_message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* No Reply Yet */}
          {!conversation.reply_message && (
            <div className="border-t pt-6">
              <div className="text-center py-8">
                <UserCheck className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No reply yet</p>
                <p className="text-sm text-gray-400 mt-1">
                  We'll respond to your message as soon as possible
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Attachment Viewer Dialog */}
      {viewingAttachment && (
        <Dialog open={showImageViewer} onOpenChange={setShowImageViewer}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
            <DialogHeader className="flex flex-row items-center justify-between">
              <DialogTitle className="truncate flex-1 mr-4">{viewingAttachment.file_name}</DialogTitle>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => downloadAttachment(viewingAttachment)}
                  className="bg-maxkonnect-blue hover:bg-maxkonnect-blue/90"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
                <Button size="sm" variant="outline" onClick={() => setShowImageViewer(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DialogHeader>
            
            <div className="flex-1 overflow-auto">
              {viewingAttachment.file_type?.startsWith('image/') ? (
                <div className="flex justify-center p-4">
                  <img
                    src={attachmentUrl}
                    alt={viewingAttachment.file_name}
                    className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-lg"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="text-6xl mb-4">📄</div>
                  <h3 className="text-lg font-semibold mb-2">Preview not available</h3>
                  <p className="text-gray-600 mb-4">
                    This file type cannot be previewed in the browser.
                  </p>
                  <Button 
                    onClick={() => downloadAttachment(viewingAttachment)}
                    className="bg-maxkonnect-pink hover:bg-maxkonnect-pink/90"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download to view
                  </Button>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default ConversationView;
