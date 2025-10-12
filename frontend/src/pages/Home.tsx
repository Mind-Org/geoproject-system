import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Map, Database, Users, Globe } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Home = () => {
  const features = [
    {
      icon: Map,
      title: "GIS & Spatial Data Integration",
      description:
        "Seamlessly integrate spatial data into your project workflows with advanced GIS capabilities.",
    },
    {
      icon: Database,
      title: "Project Management Systems",
      description:
        "Unified digital platforms that streamline project delivery and decision-making.",
    },
    {
      icon: Users,
      title: "Field Operations & Mobile",
      description:
        "Empower your field teams with mobile solutions that sync with central project data.",
    },
    {
      icon: Globe,
      title: "Custom Web Applications",
      description:
        "Tailored solutions built to meet your specific infrastructure management needs.",
    },
  ];

  const industries = [
    { name: "Infrastructure", count: "15+ Projects" },
    { name: "Telecom", count: "20+ Projects" },
    { name: "Utilities", count: "10+ Projects" },
    { name: "Engineering", count: "25+ Projects" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="GIS Infrastructure Technology"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 z-10 text-center text-white">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Spatial Intelligence for
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-secondary-foreground">
                Smarter Infrastructure
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90">
              We build spatially-enabled project management systems that help
              engineering and utility teams plan, monitor, and deliver
              infrastructure projects efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="hero" size="lg" asChild className="text-lg px-8">
                <Link to="/demo">
                  See Our Platform in Action <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <Map className="h-8 w-8 text-white" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-feature">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Complete Infrastructure Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Custom GIS, project management, and web application solutions for
              infrastructure, telecom, and engineering companies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Serving Key Industries
            </h2>
            <p className="text-xl text-muted-foreground">
              Trusted by infrastructure and engineering companies across Ireland
              and the UK
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {industries.map((industry, index) => (
              <div
                key={industry.name}
                className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-2xl font-bold mb-2">{industry.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {industry.count}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/industries">
                Explore Industries <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Infrastructure Projects?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Discover how our spatially-enabled systems can streamline your
            project delivery
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="hero"
              size="lg"
              asChild
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link to="/demo">View Product Demo</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <Link to="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
