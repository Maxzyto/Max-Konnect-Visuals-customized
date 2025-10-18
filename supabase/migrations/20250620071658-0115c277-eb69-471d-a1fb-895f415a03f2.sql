
-- Update RLS policies to allow users to insert their own roles during signup
DROP POLICY IF EXISTS "Users can insert their own roles" ON public.user_roles;

-- Create a policy that allows users to insert roles for themselves
CREATE POLICY "Users can insert their own roles" 
  ON public.user_roles 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Also allow admins to insert roles for any user
CREATE POLICY "Admins can insert any roles" 
  ON public.user_roles 
  FOR INSERT 
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
