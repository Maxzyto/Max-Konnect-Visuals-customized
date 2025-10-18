
-- Create a table for message conversations that links original messages with replies
CREATE TABLE public.message_conversations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  original_message_id UUID REFERENCES public.contact_messages(id) NOT NULL,
  reply_message TEXT,
  reply_sent_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  admin_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create a table for message attachments (images, screenshots, etc.)
CREATE TABLE public.message_attachments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.contact_messages(id),
  conversation_id UUID REFERENCES public.message_conversations(id),
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_type TEXT,
  file_size BIGINT,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add RLS policies for message conversations
ALTER TABLE public.message_conversations ENABLE ROW LEVEL SECURITY;

-- Users can view conversations for their own messages
CREATE POLICY "Users can view their message conversations" 
  ON public.message_conversations 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.contact_messages 
      WHERE id = original_message_id 
      AND email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

-- Admins can view and manage all conversations
CREATE POLICY "Admins can manage all conversations" 
  ON public.message_conversations 
  FOR ALL 
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Add RLS policies for message attachments
ALTER TABLE public.message_attachments ENABLE ROW LEVEL SECURITY;

-- Users can view attachments for their own messages
CREATE POLICY "Users can view their message attachments" 
  ON public.message_attachments 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.contact_messages 
      WHERE id = message_id 
      AND email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
    OR
    EXISTS (
      SELECT 1 FROM public.message_conversations mc
      JOIN public.contact_messages cm ON mc.original_message_id = cm.id
      WHERE mc.id = conversation_id 
      AND cm.email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );

-- Admins can manage all attachments
CREATE POLICY "Admins can manage all attachments" 
  ON public.message_attachments 
  FOR ALL 
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Users can insert attachments for their own messages
CREATE POLICY "Users can upload attachments for their messages" 
  ON public.message_attachments 
  FOR INSERT 
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.contact_messages 
      WHERE id = message_id 
      AND email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
  );
