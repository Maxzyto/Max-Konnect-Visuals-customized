import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const Services = () => {
  const servicesData = [
    {
      id: "digital-offset",
      title: "Digital & Offset Printing",
      description:
        "High-quality printing for all your needs, from small to large quantities with exceptional color accuracy.",
      items: [
        "Flyers & Brochures",
        "Posters",
        "Calendars",
        "Magazines & Catalogs",
        "Books & Booklets",
      ],
      image: "/lovable-uploads/bfddeb04-d078-4fbc-a5a2-90cae40ca55c.png",
      color: "bg-maxkonnect-yellow",
    },
    {
      id: "business-stationery",
      title: "Business Stationery",
      description:
        "Professional printed materials to enhance your brand identity and make a lasting impression.",
      items: [
        "Business Cards",
        "Letterheads",
        "Envelopes",
        "Folders",
        "Notepads",
      ],
      image: "/lovable-uploads/18d45b9e-87bb-4a8b-b088-3f0e9c929ac5.png",
      color: "bg-maxkonnect-blue",
    },
    {
      id: "large-format",
      title: "Large Format Printing",
      description:
        "Eye-catching large-scale prints for maximum visibility and impact.",
      items: [
        "Banners & Posters",
        "Billboards",
        "Vehicle Wraps",
        "Trade Show Displays",
        "Signage",
      ],
      image: "/lovable-uploads/d67fe3c4-790c-48eb-834e-ed9632ab7f83.png",
      color: "bg-maxkonnect-pink",
    },
    {
      id: "packaging",
      title: "Custom Packaging & Labels",
      description:
        "Distinctive packaging solutions that protect your products and elevate your brand.",
      items: [
        "Product Labels",
        "Stickers",
        "Branded Bags",
        "Custom Boxes",
        "Hang Tags",
      ],
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1470",
      color: "bg-maxkonnect-blue",
    },
    {
      id: "binding",
      title: "Binding and Finishing Services",
      description:
        "Complete your print projects with our professional finishing touches.",
      items: [
        "Binding (Spiral, Perfect, Wire)",
        "Folding",
        "Cutting & Trimming",
        "Laminating",
        "Perforating",
      ],
      image: "/lovable-uploads/c04a7063-6a57-4108-8d85-ef8c7416f101.png",
      color: "bg-maxkonnect-yellow",
    },
    {
      id: "specialized",
      title: "Specialized Printing",
      description:
        "Stand out with premium printing techniques that add a touch of luxury to your materials.",
      items: [
        "UV Coating",
        "Embossing",
        "Foil Stamping",
        "Die-Cutting",
        "Spot Varnish",
      ],
      image: "/lovable-uploads/157981a9-9cb0-4472-9c8d-d8c6718b3ea0.png",
      color: "bg-maxkonnect-pink",
    },
  ];

  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl max-w-3xl">
            From concept to completion, Max Konnect Visual offers a
            comprehensive range of printing services to meet all your business
            needs with uncompromising quality and fast turnaround times.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {servicesData.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col ${
                  index % 2 ? "md:flex-row-reverse" : "md:flex-row"
                } gap-8 items-center`}
                id={service.id}
              >
                <div className="w-full md:w-1/2">
                  <div className="rounded-lg shadow-lg overflow-hidden">
                    <AspectRatio ratio={16 / 9} className="w-full">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </AspectRatio>
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <div
                    className={`h-2 w-16 ${service.color} mb-4 rounded`}
                  ></div>
                  <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                  <p className="text-gray-700 mb-6">{service.description}</p>
                  <ul className="mb-6 space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center">
                        <svg
                          className="w-5 h-5 mr-2 text-maxkonnect-pink"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          ></path>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link to="/contact">Get a Quote</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-maxkonnect-pink text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Printing Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote, or upload your
            files directly to get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              variant="outline"
              className="border-black text-black hover:bg-white hover:text-maxkonnect-pink"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              className="bg-white text-maxkonnect-pink hover:bg-gray-100"
            >
              <Link to="/upload">Upload Files</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Services;
