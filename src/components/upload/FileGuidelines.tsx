
import React from 'react';
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const FileGuidelines: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>File Preparation Guidelines</CardTitle>
        <CardDescription>
          Follow these guidelines to ensure your files are print-ready
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-bold mb-2">File Formats</h3>
          <p className="text-gray-700 mb-2">We accept the following file formats:</p>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            <li>PDF (Preferred format)</li>
            <li>Adobe Illustrator (.ai)</li>
            <li>Adobe Photoshop (.psd)</li>
            <li>Adobe InDesign (.indd) - include all links</li>
            <li>JPEG (.jpg) - high resolution only</li>
            <li>PNG (.png) - high resolution only</li>
            <li>TIFF (.tiff)</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-bold mb-2">Resolution</h3>
          <p className="text-gray-700 mb-2">For best print quality:</p>
          <ul className="list-disc pl-6 text-gray-700">
            <li>300 DPI (dots per inch) minimum for all images</li>
            <li>600 DPI for line art and text</li>
            <li>Avoid using images from websites (typically 72 DPI)</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-bold mb-2">Color Mode</h3>
          <ul className="list-disc pl-6 text-gray-700">
            <li>CMYK color mode for all printed materials</li>
            <li>Convert RGB images to CMYK before submission</li>
            <li>For specific Pantone colors, please specify them in your order notes</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-bold mb-2">Bleed & Margins</h3>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Add 3mm (0.125 inch) bleed on all sides</li>
            <li>Keep important elements at least 5mm (0.25 inch) away from the trim edges</li>
            <li>Include crop marks if possible</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-bold mb-2">Fonts</h3>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Convert all fonts to outlines/curves</li>
            <li>If sending native files, include all fonts used</li>
            <li>Minimum font size: 6pt for best legibility</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-bold mb-2">File Size Limits</h3>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Maximum file size per upload: 500MB</li>
            <li>For larger files, please contact our support team</li>
          </ul>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-md">
          <h3 className="text-lg font-bold mb-2 text-maxkonnect-blue">Need Design Help?</h3>
          <p className="text-gray-700">
            If you don't have print-ready files, our design team can help create professional designs 
            for your printing needs. <Link to="/contact" className="text-maxkonnect-blue underline">Contact us</Link> for design 
            services.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default FileGuidelines;
