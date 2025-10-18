import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MainLayout from "@/layouts/MainLayout";

const Index = () => {
  const services = [
    {
      icon: "📄",
      title: "Digital & Offset Printing",
      description:
        "High-quality printing for flyers, brochures, posters, calendars and more.",
      image: "/lovable-uploads/bfddeb04-d078-4fbc-a5a2-90cae40ca55c.png",
    },
    {
      icon: "💼",
      title: "Business Stationery",
      description:
        "Professional business cards, letterheads, envelopes, and folders.",
      image: "/lovable-uploads/18d45b9e-87bb-4a8b-b088-3f0e9c929ac5.png",
    },
    {
      icon: "🖼️",
      title: "Large Format Printing",
      description:
        "Eye-catching banners, billboards, vehicle branding, and signage.",
      image: "/lovable-uploads/d67fe3c4-790c-48eb-834e-ed9632ab7f83.png",
    },
    {
      icon: "📦",
      title: "Custom Packaging & Labels",
      description: "Distinctive product labels, branded bags, and boxes.",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1470",
    },
    {
      icon: "📚",
      title: "Binding and Finishing",
      description:
        "Complete your projects with our binding, folding, cutting, laminating services.",
      image: "/lovable-uploads/c04a7063-6a57-4108-8d85-ef8c7416f101.png",
    },
    {
      icon: "✨",
      title: "Specialized Printing",
      description:
        "Stand out with UV coating, embossing, foil stamping, die-cutting.",
      image: "/lovable-uploads/157981a9-9cb0-4472-9c8d-d8c6718b3ea0.png",
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        <video
          className="absolute inset-0 z-0 object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster="/lovable-uploads/f9013d46-a8e5-40a0-bb6e-2733e2e23ba8.png"
        >
          {/* The video file source */}
          <source src="/public/lovable-uploads/Max Konnect Visuals.mp4" />
        </video>
        <div className="absolute inset-0 bg-black/70 z-0"></div>
        <div className="container relative z-10 px-4 py-24 md:py-32 mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            From Concept to Canvas –
            <br />
            <span className="text-maxkonnect-pink">We Print Your Story</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            High-quality, cost-effective printing solutions for businesses and
            individuals, ensuring fast turnaround times and excellent customer
            service.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-maxkonnect-pink hover:bg-maxkonnect-pink/90 text-white"
            >
              <Link to="/services">Explore Our Services</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-maxkonnect-blue text-maxkonnect-pink hover:bg-maxkonnect-blue/20"
            >
              <Link to="/upload">Upload Your Files</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive range of printing services to meet all
              your needs, from business essentials to specialized custom
              projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{service.icon}</span>
                    <h3 className="text-xl font-bold">{service.title}</h3>
                  </div>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-maxkonnect-blue to-maxkonnect-pink text-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our satisfied customers and experience the Max Konnect
            difference. Quick turnaround times, exceptional quality, and
            personalized service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-maxkonnect-pink hover:bg-gray-100"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-maxkonnect-pink hover:bg-white/10"
            >
              <Link to="/upload">Upload Files</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients
              have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "Max Konnect delivered our business cards and brochures ahead of
                schedule. The quality exceeded our expectations, and their
                customer service was exceptional."
              </p>
              <p className="font-bold">- Sarah Johnson, Marketing Director</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "We've been using Max Konnect for all our large format printing
                needs. Their attention to detail and color accuracy is
                impressive. Highly recommended!"
              </p>
              <p className="font-bold">- Michael Addo, Event Coordinator</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "The team at Max Konnect helped us design and print our product
                packaging. The results were stunning and have significantly
                boosted our brand image."
              </p>
              <p className="font-bold">
                - Elizabeth Mensah, Small Business Owner
              </p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;
