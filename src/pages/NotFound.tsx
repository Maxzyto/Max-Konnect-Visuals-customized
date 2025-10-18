
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <Link to="/" className="mb-8">
        <img 
          src="/lovable-uploads/d768ef39-11bd-46f4-bec2-a680f825d144.png" 
          alt="Max Konnect Visual Logo" 
          className="h-16 w-auto" 
        />
      </Link>
      
      <div className="text-center">
        <h1 className="text-9xl font-bold text-maxkonnect-pink mb-4">404</h1>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-0.5 w-16 bg-gray-300"></div>
          <p className="text-2xl text-gray-600">Page Not Found</p>
          <div className="h-0.5 w-16 bg-gray-300"></div>
        </div>
        
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't seem to exist. It might have been moved, deleted, or never existed in the first place.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link to="/">Return to Home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
