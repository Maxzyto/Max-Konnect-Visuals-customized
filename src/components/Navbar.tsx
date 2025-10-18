import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { useToast } from "@/components/ui/use-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { toast } = useToast();

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Services", path: "/services" },
    { title: "About", path: "/about" },
    { title: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      if (session?.user) {
        checkAdminStatus(session.user.id);
      }
    };
    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkAdminStatus(session.user.id);
      } else {
        setIsAdmin(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminStatus = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .single();

      setIsAdmin(!error && !!data);
    } catch (error) {
      setIsAdmin(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      toast({
        title: "Signed out successfully",
        description: "You have been logged out of your account.",
      });
      navigate("/");
    } catch (error: any) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getUserDisplayName = () => {
    if (user?.user_metadata?.first_name) {
      return `${user.user_metadata.first_name} ${
        user.user_metadata.last_name || ""
      }`.trim();
    }
    return user?.email?.split("@")[0] || "User";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex items-center justify-between h-16 px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/lovable-uploads/d768ef39-11bd-46f4-bec2-a680f825d144.png"
            alt="Max Konnect Visual Logo"
            className="h-20 w-auto"
          />
        </Link>

        {isMobile ? (
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80%] sm:w-[350px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-lg font-medium hover:text-maxkonnect-pink transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.title}
                  </Link>
                ))}
                <div className="flex flex-col gap-2 mt-4">
                  {user ? (
                    <>
                      <div className="text-sm text-gray-600 mb-2">
                        Welcome, {getUserDisplayName()}!
                      </div>
                      <Button
                        asChild
                        variant="outline"
                        className="border-maxkonnect-blue text-maxkonnect-blue hover:bg-maxkonnect-blue/10"
                      >
                        <Link to="/upload" onClick={() => setIsOpen(false)}>
                          Upload Files
                        </Link>
                      </Button>
                      {isAdmin && (
                        <Button
                          asChild
                          variant="outline"
                          className="border-maxkonnect-pink text-maxkonnect-pink hover:bg-maxkonnect-pink/10"
                        >
                          <Link to="/admin" onClick={() => setIsOpen(false)}>
                            Admin Dashboard
                          </Link>
                        </Button>
                      )}
                      <Button variant="outline" onClick={handleSignOut}>
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button asChild variant="outline">
                        <Link to="/auth" onClick={() => setIsOpen(false)}>
                          Login / Sign Up
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="border-maxkonnect-blue text-maxkonnect-blue hover:bg-maxkonnect-blue/10"
                      >
                        <Link to="/upload" onClick={() => setIsOpen(false)}>
                          Upload Files
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        ) : (
          <>
            <nav className="hidden md:flex gap-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm font-medium transition-colors hover:text-maxkonnect-pink"
                >
                  {link.title}
                </Link>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-2">
              {user ? (
                <>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-maxkonnect-blue text-maxkonnect-blue hover:bg-maxkonnect-blue/10"
                  >
                    <Link to="/upload">Upload Files</Link>
                  </Button>
                  {isAdmin && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-maxkonnect-pink text-maxkonnect-pink hover:bg-maxkonnect-pink/10"
                    >
                      <Link to="/admin">Admin</Link>
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        {getUserDisplayName()}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={handleSignOut}>
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Button
                    asChild
                    size="sm"
                    className="bg-maxkonnect-pink text-white hover:bg-maxkonnect-pink/90"
                  >
                    <Link to="/auth">Login / Sign Up</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-maxkonnect-blue text-maxkonnect-blue hover:bg-maxkonnect-blue/10"
                  >
                    <Link to="/upload">Upload Files</Link>
                  </Button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
