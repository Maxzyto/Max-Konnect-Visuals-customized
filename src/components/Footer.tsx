
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto pt-12 pb-6 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Max Konnect Visual</h3>
            <p className="text-gray-300 mb-4">From Concept to Canvas – We Print Your Story.</p>
            <img 
              src="/lovable-uploads/d768ef39-11bd-46f4-bec2-a680f825d144.png" 
              alt="Max Konnect Visual Logo" 
              className="h-12 w-auto" 
            />
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-maxkonnect-pink">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-maxkonnect-pink">Services</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-maxkonnect-pink">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-maxkonnect-pink">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Digital & Offset Printing</span></li>
              <li><span className="text-gray-300">Business Stationery</span></li>
              <li><span className="text-gray-300">Large Format Printing</span></li>
              <li><span className="text-gray-300">Custom Packaging & Labels</span></li>
              <li><span className="text-gray-300">Binding and Finishing</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <address className="not-italic text-gray-300">
              <p>Weija, 43 Sax ST.</p> 
              <p>GS-0096-9329, Accra</p>
              <p className="mt-2">Email: konnectmax@gmail.com</p>
              <p>Phone: +233249904081</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-6 mt-6 text-sm text-gray-400 text-center">
          <p>© {new Date().getFullYear()} Max Konnect Visual. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
