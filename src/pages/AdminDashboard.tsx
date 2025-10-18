import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Download, 
  Reply, 
  Eye, 
  Mail, 
  FileText, 
  Clock, 
  User,
  MessageSquare,
  Upload,
  CheckCircle
} from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import ImageViewer from "@/components/admin/ImageViewer";
import MessageChat from "@/components/admin/MessageChat";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  read_by_admin: boolean;
}

interface UploadedFile {
  id: string;
  file_name: string;
  file_path: string;
  file_size: number;
  file_type: string;
  uploaded_at: string;
  user_id: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [replying, setReplying] = useState(false);
  const [viewingFile, setViewingFile] = useState<UploadedFile | null>(null);
  const [fileUrl, setFileUrl] = useState<string>("");
  const [showMessageChat, setShowMessageChat] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);

  useEffect(() => {
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      console.log('Checking admin status...');
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        console.log('No user found, redirecting to login');
        navigate('/login');
        return;
      }

      console.log('User found:', user.id);

      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('*')
        .eq('user_id', user.id);

      console.log('All user roles:', roleData);
      
      if (roleError) {
        console.error('Error checking roles:', roleError);
        toast({
          title: "Error checking permissions",
          description: roleError.message,
          variant: "destructive",
        });
        navigate('/');
        return;
      }

      const hasAdminRole = roleData?.some(role => role.role === 'admin');
      
      console.log('Has admin role:', hasAdminRole);

      if (!hasAdminRole) {
        console.log('User is not an admin');
        toast({
          title: "Access Denied",
          description: "You don't have admin privileges",
          variant: "destructive",
        });
        navigate('/');
        return;
      }

      console.log('User is admin, loading data...');
      setIsAdmin(true);
      await loadData();
    } catch (error) {
      console.error('Error in checkAdminStatus:', error);
      toast({
        title: "Error checking admin status",
        description: "Please try logging in again",
        variant: "destructive",
      });
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const loadData = async () => {
    try {
      console.log('Loading contact messages...');
      const { data: messagesData, error: messagesError } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (messagesError) {
        console.error('Error loading messages:', messagesError);
        throw messagesError;
      }
      console.log('Messages loaded:', messagesData?.length || 0);
      setMessages(messagesData || []);

      console.log('Loading uploaded files...');
      const { data: filesData, error: filesError } = await supabase
        .from('uploaded_files')
        .select('*')
        .order('uploaded_at', { ascending: false });

      if (filesError) {
        console.error('Error loading files:', filesError);
        throw filesError;
      }
      console.log('Files loaded:', filesData?.length || 0);
      setFiles(filesData || []);
    } catch (error: any) {
      console.error('Error in loadData:', error);
      toast({
        title: "Error loading data",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const markMessageAsRead = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ read_by_admin: true })
        .eq('id', messageId);

      if (error) throw error;

      setMessages(prev => 
        prev.map(msg => 
          msg.id === messageId ? { ...msg, read_by_admin: true } : msg
        )
      );

      toast({
        title: "Message marked as read",
      });
    } catch (error: any) {
      toast({
        title: "Error updating message",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleSendReply = async (replyText: string) => {
    if (!selectedMessage || !replyText.trim()) return;

    setReplying(true);
    try {
      // Get current admin user
      const { data: { user } } = await supabase.auth.getUser();
      
      // Store the conversation in the database
      const { error: conversationError } = await supabase
        .from('message_conversations')
        .insert({
          original_message_id: selectedMessage.id,
          reply_message: replyText,
          admin_id: user?.id,
          reply_sent_at: new Date().toISOString()
        });

      if (conversationError) throw conversationError;

      // Send email reply
      const response = await fetch('/functions/v1/send-reply-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: selectedMessage.email,
          name: selectedMessage.name,
          subject: selectedMessage.subject,
          replyMessage: replyText,
          originalMessage: selectedMessage.message,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      toast({
        title: "Reply sent successfully!",
        description: `Email reply sent to ${selectedMessage.email}`,
      });

      // Mark message as read
      await markMessageAsRead(selectedMessage.id);
      
      setShowMessageChat(false);
      setSelectedMessage(null);
    } catch (error: any) {
      toast({
        title: "Error sending reply",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setReplying(false);
    }
  };

  const viewFile = async (file: UploadedFile) => {
    try {
      const { data, error } = await supabase.storage
        .from('uploads')
        .createSignedUrl(file.file_path, 60 * 60); // 1 hour expiry

      if (error) throw error;

      setViewingFile(file);
      setFileUrl(data.signedUrl);
      setShowImageViewer(true);
    } catch (error: any) {
      toast({
        title: "Error viewing file",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const downloadFile = async (file: UploadedFile) => {
    try {
      const { data, error } = await supabase.storage
        .from('uploads')
        .download(file.file_path);

      if (error) throw error;

      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.file_name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "File downloaded",
        description: `${file.file_name} has been downloaded`,
      });
    } catch (error: any) {
      toast({
        title: "Error downloading file",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFileIcon = (fileType: string) => {
    if (fileType?.startsWith('image/')) return '🖼️';
    if (fileType === 'application/pdf') return '📄';
    if (fileType?.includes('video/')) return '🎥';
    return '📁';
  };

  const unreadMessagesCount = messages.filter(msg => !msg.read_by_admin).length;

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-maxkonnect-pink mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-maxkonnect-pink via-maxkonnect-blue to-maxkonnect-pink text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Admin Dashboard</h1>
              <p className="text-xl opacity-90">Manage messages and uploaded files</p>
            </div>
            <div className="hidden md:flex gap-6 text-center">
              <div className="bg-white/20 rounded-lg p-4">
                <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{messages.length}</div>
                <div className="text-sm opacity-75">Messages</div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <Upload className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{files.length}</div>
                <div className="text-sm opacity-75">Files</div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <Mail className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{unreadMessagesCount}</div>
                <div className="text-sm opacity-75">Unread</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="messages" className="space-y-8">
            <TabsList className="grid grid-cols-2 mb-8 bg-white shadow-sm">
              <TabsTrigger value="messages" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Messages ({messages.length})
                {unreadMessagesCount > 0 && (
                  <Badge variant="destructive" className="ml-1">{unreadMessagesCount}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="files" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Files ({files.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="messages">
              <Card className="shadow-lg">
                <CardHeader className="bg-gradient-to-r from-maxkonnect-pink/10 to-maxkonnect-blue/10">
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-maxkonnect-pink" />
                    Contact Messages
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {messages.length === 0 ? (
                    <div className="text-center py-12">
                      <Mail className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No messages found</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <Card
                          key={message.id}
                          className={`transition-all hover:shadow-md ${
                            message.read_by_admin ? 'bg-gray-50' : 'bg-white border-l-4 border-l-maxkonnect-pink'
                          }`}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarFallback className={`${message.read_by_admin ? 'bg-gray-300' : 'bg-maxkonnect-pink'} text-white`}>
                                    {message.name.charAt(0).toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-semibold text-lg">{message.name}</h3>
                                  <p className="text-gray-600 flex items-center gap-1">
                                    <Mail className="h-3 w-3" />
                                    {message.email}
                                  </p>
                                  {message.subject && (
                                    <p className="text-sm font-medium text-maxkonnect-blue mt-1">
                                      Subject: {message.subject}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <Badge variant={message.read_by_admin ? "secondary" : "default"}>
                                  {message.read_by_admin ? (
                                    <><CheckCircle className="h-3 w-3 mr-1" /> Read</>
                                  ) : (
                                    <><Clock className="h-3 w-3 mr-1" /> Unread</>
                                  )}
                                </Badge>
                                <span className="text-sm text-gray-500 flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {formatDate(message.created_at)}
                                </span>
                              </div>
                            </div>
                            
                            <div className="bg-gray-50 rounded-lg p-4 mb-4">
                              <p className="text-gray-700 leading-relaxed">{message.message}</p>
                            </div>
                            
                            <div className="flex gap-2">
                              {!message.read_by_admin && (
                                <Button
                                  size="sm"
                                  onClick={() => markMessageAsRead(message.id)}
                                  className="bg-maxkonnect-blue hover:bg-maxkonnect-blue/90"
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Mark as Read
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedMessage(message);
                                  setShowMessageChat(true);
                                }}
                                className="border-maxkonnect-pink text-maxkonnect-pink hover:bg-maxkonnect-pink/10"
                              >
                                <Reply className="h-4 w-4 mr-1" />
                                Reply
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="files">
              <Card className="shadow-lg">
                <CardHeader className="bg-gradient-to-r from-maxkonnect-blue/10 to-maxkonnect-pink/10">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-maxkonnect-blue" />
                    Uploaded Files
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {files.length === 0 ? (
                    <div className="text-center py-12">
                      <Upload className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No files uploaded yet</p>
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {files.map((file) => (
                        <Card key={file.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="text-2xl">{getFileIcon(file.file_type)}</div>
                              <Badge variant="outline" className="text-xs">
                                {formatFileSize(file.file_size)}
                              </Badge>
                            </div>
                            <h3 className="font-medium truncate mb-2" title={file.file_name}>
                              {file.file_name}
                            </h3>
                            <div className="text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1 mb-1">
                                <Clock className="h-3 w-3" />
                                {formatDate(file.uploaded_at)}
                              </div>
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {file.user_id ? file.user_id.substring(0, 8) + '...' : 'Anonymous'}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => viewFile(file)}
                                className="flex-1"
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => downloadFile(file)}
                                className="bg-maxkonnect-blue hover:bg-maxkonnect-blue/90"
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Message Chat Dialog */}
      <MessageChat
        isOpen={showMessageChat}
        onClose={() => {
          setShowMessageChat(false);
          setSelectedMessage(null);
        }}
        message={selectedMessage}
        onSendReply={handleSendReply}
        replying={replying}
      />

      {/* Image Viewer Dialog */}
      {viewingFile && (
        <ImageViewer
          isOpen={showImageViewer}
          onClose={() => {
            setShowImageViewer(false);
            setViewingFile(null);
            setFileUrl("");
          }}
          fileName={viewingFile.file_name}
          fileUrl={fileUrl}
          fileType={viewingFile.file_type}
          onDownload={() => downloadFile(viewingFile)}
        />
      )}
    </MainLayout>
  );
};

export default AdminDashboard;
