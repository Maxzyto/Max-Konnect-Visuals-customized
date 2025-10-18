import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import MainLayout from "@/layouts/MainLayout";

const AdminSignUp = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    adminCode: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (formData.adminCode !== "ADMIN2024") {
      toast({
        title: "Error",
        description: "Invalid admin code",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      console.log('Starting admin signup process...');
      
      // Sign up the user with proper redirect URL
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/admin`,
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            is_admin: true
          }
        }
      });

      if (error) {
        console.error('Signup error:', error);
        throw error;
      }

      console.log('Signup successful:', data);

      if (data.user) {
        // Check if email confirmation is required
        if (!data.user.email_confirmed_at) {
          // User needs to confirm email first
          toast({
            title: "Check your email",
            description: "We've sent you a confirmation link. Click it to complete your admin account setup.",
          });
          
          // Set up a listener for when they come back after email confirmation
          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (event === 'SIGNED_IN' && session?.user?.email_confirmed_at) {
              console.log('User confirmed email, setting up admin role...');
              await setupAdminRole(session.user.id);
              subscription.unsubscribe();
            }
          });
          
          return;
        } else {
          // Email is already confirmed, set up admin role immediately
          await setupAdminRole(data.user.id);
        }
      }
    } catch (error: any) {
      console.error('Admin signup error:', error);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const setupAdminRole = async (userId: string) => {
    try {
      console.log('Setting up admin role for user:', userId);
      
      // Wait a moment for the user creation trigger to complete
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Delete any existing user role (the trigger creates a 'user' role by default)
      const { error: deleteError } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId);

      if (deleteError) {
        console.error('Error deleting existing role:', deleteError);
      }

      // Assign admin role
      const { error: roleError } = await supabase
        .from('user_roles')
        .insert({
          user_id: userId,
          role: 'admin'
        });

      if (roleError) {
        console.error('Error assigning admin role:', roleError);
        toast({
          title: "Account created but role assignment failed",
          description: "Please contact support to get admin privileges.",
          variant: "destructive",
        });
      } else {
        console.log('Admin role assigned successfully');
        toast({
          title: "Admin account created!",
          description: "You can now access the admin dashboard.",
        });
        // Navigate to admin dashboard
        navigate('/admin');
      }
    } catch (error: any) {
      console.error('Error setting up admin role:', error);
      toast({
        title: "Role assignment failed",
        description: "Please try logging in again or contact support.",
        variant: "destructive",
      });
    }
  };

  return (
    <MainLayout>
      <section className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Admin Sign Up</CardTitle>
            <CardDescription>
              Create an admin account to manage the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="adminCode">Admin Code</Label>
                <Input
                  id="adminCode"
                  name="adminCode"
                  type="password"
                  required
                  placeholder="Enter admin code"
                  value={formData.adminCode}
                  onChange={handleInputChange}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-maxkonnect-pink hover:bg-maxkonnect-pink/90"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Admin Account"}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-maxkonnect-blue hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </MainLayout>
  );
};

export default AdminSignUp;
