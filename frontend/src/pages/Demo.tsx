import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ExternalLink,
  Map,
  Database,
  Users,
  Calendar,
  FileText,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react";

const Demo = () => {
  const features = [
    {
      icon: Map,
      title: "Interactive Web Mapping",
      description:
        "View and manage civil works on ArcGIS-powered maps with real-time updates",
    },
    {
      icon: Database,
      title: "Project Data Management",
      description:
        "Track job packs, licenses, contractors, and crew assignments in one place",
    },
    {
      icon: Users,
      title: "Field Operations",
      description:
        "Mobile-friendly forms for field crews with offline capabilities and attachments",
    },
    {
      icon: Calendar,
      title: "Gantt Scheduling",
      description:
        "Visual scheduling with drag-and-drop crew assignments and timeline management",
    },
    {
      icon: FileText,
      title: "License Tracking",
      description:
        "Automated reports for license expirations with export to CSV and PDF",
    },
    {
      icon: TrendingUp,
      title: "Power BI Dashboards",
      description:
        "Real-time analytics and KPIs for civil works progress and cost tracking",
    },
    {
      icon: Shield,
      title: "Quality Control",
      description:
        "QC workflows with auditor sign-offs, work status tracking, and documentation",
    },
    {
      icon: Zap,
      title: "Route Analysis",
      description:
        "Optimize field crew routes using real-time geolocation and waypoint planning",
    },
  ];

  const capabilities = [
    "User authentication via ArcGIS OAuth",
    "Multi-layer spatial data visualization",
    "Customizable status workflows",
    "Role-based access control",
    "Attachment management with gallery view",
    "Export capabilities (CSV, PDF)",
    "Responsive design for desktop and mobile",
    "Real-time data synchronization",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Product Demo: Terravio
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-white/90">
            Experience our spatially-enabled project management platform in
            action
          </p>
          <Button
            variant="hero"
            size="lg"
            asChild
            className="bg-white text-primary hover:bg-white/90 text-lg px-8"
          >
            <a
              href="https://terravio-frontend.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch Live Demo <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      {/* Demo Video/Screenshot Section */}
      <section className="py-20 bg-gradient-feature">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden shadow-xl max-w-6xl mx-auto">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <Map className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Interactive Platform Demo
                </h3>
                <p className="text-muted-foreground mb-6">
                  Click the button above to explore the full platform
                </p>
                <Button variant="secondary" size="lg" asChild>
                  <a
                    href="https://terravio-frontend.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Demo <ExternalLink className="ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Platform Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Terravio brings together GIS, project management, and field
              operations in one powerful platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mb-2">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">
              Key Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {capabilities.map((capability, index) => (
                <div
                  key={capability}
                  className="flex items-start bg-card p-4 rounded-lg border border-border hover:shadow-md transition-all animate-slide-in-left"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-accent text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">Want to See More?</h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Schedule a personalized demo to see how Terravio can be
                customized for your specific infrastructure needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="hero"
                  size="lg"
                  asChild
                  className="bg-white text-primary hover:bg-white/90"
                >
                  <Link to="/contact">Request Full Demo</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  <a
                    href="https://terravio-frontend.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Try Live Demo <ExternalLink className="ml-2" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Demo;
