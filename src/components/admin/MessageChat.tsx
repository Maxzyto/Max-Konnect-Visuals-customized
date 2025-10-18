
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Mail, Clock, User } from "lucide-react";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  read_by_admin: boolean;
}

interface MessageChatProps {
  isOpen: boolean;
  onClose: () => void;
  message: ContactMessage | null;
  onSendReply: (replyText: string) => Promise<void>;
  replying: boolean;
}

const MessageChat: React.FC<MessageChatProps> = ({
  isOpen,
  onClose,
  message,
  onSendReply,
  replying
}) => {
  const [replyText, setReplyText] = useState("");

  const handleSendReply = async () => {
    if (!replyText.trim()) return;
    await onSendReply(replyText);
    setReplyText("");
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

  if (!message) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-maxkonnect-pink" />
            Message Conversation
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex flex-col h-[60vh]">
          {/* Message Header */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-maxkonnect-pink text-white">
                      {message.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{message.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {message.email}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={message.read_by_admin ? "secondary" : "default"}>
                    {message.read_by_admin ? "Read" : "Unread"}
                  </Badge>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3" />
                    {formatDate(message.created_at)}
                  </p>
                </div>
              </div>
              
              {message.subject && (
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700">Subject:</p>
                  <p className="text-sm">{message.subject}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Message Content */}
          <div className="flex-1 overflow-y-auto mb-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="mt-1">
                    <AvatarFallback className="bg-gray-100">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-900 mb-1">{message.name}</p>
                      <p className="text-gray-700 whitespace-pre-wrap">{message.message}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{formatDate(message.created_at)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reply Section */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Avatar>
                  <AvatarFallback className="bg-maxkonnect-blue text-white">
                    A
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 mb-2">Reply as Admin</p>
                  <Textarea
                    placeholder="Type your reply here..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={4}
                    className="mb-3"
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose} disabled={replying}>
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSendReply}
                      disabled={replying || !replyText.trim()}
                      className="bg-maxkonnect-pink hover:bg-maxkonnect-pink/90"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {replying ? "Sending..." : "Send Reply"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MessageChat;
