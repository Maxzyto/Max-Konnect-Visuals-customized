
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Search, Filter, Calendar as CalendarIcon, MessageSquare, Image, FileText } from "lucide-react";
import { format } from "date-fns";
import MainLayout from "@/layouts/MainLayout";
import ConversationView from "@/components/messages/ConversationView";
import MessageFilters from "@/components/messages/MessageFilters";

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

interface FilterState {
  search: string;
  dateRange: { start: Date | null; end: Date | null };
  sender: string;
  mediaType: string;
}

const Messages = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [conversations, setConversations] = useState<MessageConversation[]>([]);
  const [filteredConversations, setFilteredConversations] = useState<MessageConversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<MessageConversation | null>(null);
  const [user, setUser] = useState<any>(null);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    dateRange: { start: null, end: null },
    sender: "all",
    mediaType: "all"
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [conversations, filters]);

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }

      setUser(user);
      await loadConversations(user);
    } catch (error: any) {
      console.error('Auth error:', error);
      toast({
        title: "Authentication error",
        description: "Please log in to view your messages",
        variant: "destructive",
      });
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const loadConversations = async (user: any) => {
    try {
      // Load user's contact messages with replies
      const { data: messages, error: messagesError } = await supabase
        .from('contact_messages')
        .select('*')
        .eq('email', user.email)
        .order('created_at', { ascending: false });

      if (messagesError) throw messagesError;

      // Load conversations for these messages
      const conversationsData: MessageConversation[] = [];
      
      for (const message of messages || []) {
        const { data: replies, error: repliesError } = await supabase
          .from('message_conversations')
          .select('*')
          .eq('original_message_id', message.id)
          .order('created_at', { ascending: true });

        if (repliesError) {
          console.error('Error loading replies:', repliesError);
          continue;
        }

        // Load attachments for this message
        const { data: attachments, error: attachmentsError } = await supabase
          .from('message_attachments')
          .select('*')
          .eq('message_id', message.id);

        if (attachmentsError) {
          console.error('Error loading attachments:', attachmentsError);
        }

        // Create conversation object
        const conversation: MessageConversation = {
          id: message.id,
          original_message: message,
          reply_message: replies?.[0]?.reply_message || null,
          reply_sent_at: replies?.[0]?.reply_sent_at || null,
          admin_id: replies?.[0]?.admin_id || null,
          attachments: attachments || []
        };

        conversationsData.push(conversation);
      }

      setConversations(conversationsData);
    } catch (error: any) {
      console.error('Error loading conversations:', error);
      toast({
        title: "Error loading messages",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const applyFilters = () => {
    let filtered = [...conversations];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(conv => 
        conv.original_message.subject?.toLowerCase().includes(searchLower) ||
        conv.original_message.message.toLowerCase().includes(searchLower) ||
        conv.reply_message?.toLowerCase().includes(searchLower)
      );
    }

    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      filtered = filtered.filter(conv => {
        const messageDate = new Date(conv.original_message.created_at);
        const start = filters.dateRange.start;
        const end = filters.dateRange.end;
        
        if (start && messageDate < start) return false;
        if (end && messageDate > end) return false;
        return true;
      });
    }

    // Media type filter
    if (filters.mediaType !== "all") {
      filtered = filtered.filter(conv => {
        if (filters.mediaType === "with-media") {
          return conv.attachments && conv.attachments.length > 0;
        } else if (filters.mediaType === "images") {
          return conv.attachments?.some(att => att.file_type?.startsWith('image/'));
        } else if (filters.mediaType === "documents") {
          return conv.attachments?.some(att => !att.file_type?.startsWith('image/'));
        }
        return true;
      });
    }

    setFilteredConversations(filtered);
  };

  const getConversationStatus = (conversation: MessageConversation) => {
    if (conversation.reply_message) {
      return { status: "replied", color: "bg-green-500" };
    }
    return { status: "pending", color: "bg-yellow-500" };
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-maxkonnect-pink mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your messages...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-maxkonnect-pink via-maxkonnect-blue to-maxkonnect-pink text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Message History</h1>
              <p className="text-xl opacity-90">View your conversations and replies</p>
            </div>
            <div className="hidden md:flex gap-6 text-center">
              <div className="bg-white/20 rounded-lg p-4">
                <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{conversations.length}</div>
                <div className="text-sm opacity-75">Total Messages</div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <FileText className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">
                  {conversations.filter(c => c.reply_message).length}
                </div>
                <div className="text-sm opacity-75">Replied</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Messages List */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-maxkonnect-pink" />
                      Messages
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowFilters(!showFilters)}
                    >
                      <Filter className="h-4 w-4 mr-1" />
                      Filter
                    </Button>
                  </CardTitle>
                  
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search messages..."
                      value={filters.search}
                      onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                      className="pl-10"
                    />
                  </div>

                  {/* Filters */}
                  {showFilters && (
                    <MessageFilters
                      filters={filters}
                      onFiltersChange={setFilters}
                    />
                  )}
                </CardHeader>
                <CardContent className="p-0 max-h-96 overflow-y-auto">
                  {filteredConversations.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No messages found</p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {filteredConversations.map((conversation) => {
                        const status = getConversationStatus(conversation);
                        return (
                          <div
                            key={conversation.id}
                            className={`p-4 cursor-pointer hover:bg-gray-50 border-l-4 transition-colors ${
                              selectedConversation?.id === conversation.id
                                ? 'bg-maxkonnect-pink/5 border-l-maxkonnect-pink'
                                : 'border-l-transparent'
                            }`}
                            onClick={() => setSelectedConversation(conversation)}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <p className="font-medium text-sm">
                                  {conversation.original_message.subject || 'No Subject'}
                                </p>
                                <p className="text-xs text-gray-600">
                                  From: {conversation.original_message.name}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${status.color}`}></div>
                                {conversation.attachments && conversation.attachments.length > 0 && (
                                  <Image className="h-3 w-3 text-gray-400" />
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-gray-500 truncate">
                              {conversation.original_message.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {formatDate(conversation.original_message.created_at)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Conversation View */}
            <div className="lg:col-span-2">
              {selectedConversation ? (
                <ConversationView conversation={selectedConversation} />
              ) : (
                <Card className="shadow-lg h-96">
                  <CardContent className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">Select a message to view the conversation</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Messages;
