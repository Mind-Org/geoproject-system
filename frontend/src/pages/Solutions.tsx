import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Map,
  Database,
  Smartphone,
  Code,
  Globe,
  Network,
  FileText,
  BarChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Solutions = () => {
  const solutions = [
    {
      icon: Map,
      title: "GIS & Spatial Data Integration",
      description:
        "Seamlessly integrate geographic information systems into your project workflows",
      features: [
        "ArcGIS Online integration",
        "Custom web mapping applications",
        "Spatial data analysis and visualization",
        "Real-time location tracking",
        "Multi-layer data management",
      ],
      color: "from-primary to-secondary",
    },
    {
      icon: Database,
      title: "Project Management Systems",
      description:
        "Unified platforms that streamline project delivery and decision-making",
      features: [
        "Civils status tracking and reporting",
        "Job pack management",
        "License and permit tracking",
        "Crew scheduling with Gantt charts",
        "Real-time project dashboards",
      ],
      color: "from-secondary to-accent",
    },
    {
      icon: Smartphone,
      title: "Field Operations & Mobile Solutions",
      description:
        "Empower your field teams with mobile-first tools that sync seamlessly",
      features: [
        "Offline-capable mobile apps",
        "Field data collection forms",
        "Photo and document attachments",
        "GPS-enabled asset tracking",
        "Quality control workflows",
      ],
      color: "from-accent to-primary",
    },
    {
      icon: Code,
      title: "Custom Web Applications",
      description:
        "Tailored digital solutions built to meet your specific business needs",
      features: [
        "React & TypeScript development",
        "RESTful API integration",
        "Responsive design for all devices",
        "Role-based access control",
        "Scalable cloud architecture",
      ],
      color: "from-primary to-accent",
    },
  ];

  const technologies = [
    { name: "ArcGIS", icon: Globe },
    { name: "React", icon: Code },
    { name: "PostgreSQL", icon: Database },
    { name: "Leaflet", icon: Map },
    { name: "TypeScript", icon: FileText },
    { name: "Power BI", icon: BarChart },
    { name: "REST APIs", icon: Network },
    { name: "Mobile", icon: Smartphone },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Our Solutions
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Comprehensive spatially-enabled systems designed to transform how
            you manage infrastructure projects
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card
                key={solution.title}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${solution.color} rounded-lg flex items-center justify-center mb-4`}
                  >
                    <solution.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{solution.title}</CardTitle>
                  <CardDescription className="text-base">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Technologies We Use</h2>
            <p className="text-xl text-muted-foreground">
              Built with modern, proven technologies for reliability and
              scalability
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <div
                key={tech.name}
                className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <tech.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-accent text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl mb-8 text-white/90">
                Let's discuss how our solutions can transform your
                infrastructure projects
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
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
