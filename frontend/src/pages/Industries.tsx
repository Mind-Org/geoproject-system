import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Radio,
  Zap,
  HardHat,
  Network,
  MapPin,
  FileCheck,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Industries = () => {
  const industries = [
    {
      icon: Building2,
      title: "Infrastructure",
      description:
        "End-to-end project management for roads, bridges, and public works",
      benefits: [
        "Spatial tracking of construction progress",
        "Multi-project coordination and planning",
        "Contractor and crew management",
        "Permit and license tracking",
        "As-built documentation",
      ],
      examples: "Roads, Bridges, Public Works, Urban Development",
    },
    {
      icon: Radio,
      title: "Telecom",
      description:
        "Network deployment and maintenance systems for telecom operators",
      benefits: [
        "Fibre duct and chamber tracking",
        "Network rollout progress monitoring",
        "Site survey and installation workflows",
        "Asset mapping and inventory",
        "Service area planning",
      ],
      examples: "Fibre Networks, 5G Deployment, Tower Infrastructure",
    },
    {
      icon: Zap,
      title: "Utilities",
      description:
        "Asset management and field operations for utility providers",
      benefits: [
        "Asset lifecycle management",
        "Work order and crew scheduling",
        "Outage management and response",
        "Inspection and maintenance tracking",
        "Regulatory compliance reporting",
      ],
      examples: "Water, Gas, Electric, District Heating",
    },
    {
      icon: HardHat,
      title: "Engineering & Construction",
      description:
        "Project delivery systems for engineering and construction firms",
      benefits: [
        "Integrated design and construction data",
        "Quality control and inspection workflows",
        "Subcontractor coordination",
        "Cost tracking and reporting",
        "Schedule management with Gantt charts",
      ],
      examples: "Civil Engineering, MEP, Site Development",
    },
  ];

  const commonFeatures = [
    {
      icon: MapPin,
      title: "Location Intelligence",
      description: "Spatial visualization and analysis of all project data",
    },
    {
      icon: Network,
      title: "Integration",
      description:
        "Seamless connection with existing GIS and enterprise systems",
    },
    {
      icon: FileCheck,
      title: "Compliance",
      description: "Built-in workflows for regulatory and quality requirements",
    },
    {
      icon: TrendingUp,
      title: "Analytics",
      description: "Real-time dashboards and reporting for decision-making",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Industries We Serve
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Specialized solutions tailored for infrastructure, telecom,
            utilities, and engineering sectors
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <Card
                key={industry.title}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-lg flex items-center justify-center mb-4">
                    <industry.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{industry.title}</CardTitle>
                  <CardDescription className="text-base">
                    {industry.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {industry.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                          <span className="text-muted-foreground">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Examples:</span>{" "}
                      {industry.examples}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Features */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Cross-Industry Capabilities
            </h2>
            <p className="text-xl text-muted-foreground">
              Core features that power solutions across all sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {commonFeatures.map((feature, index) => (
              <Card
                key={feature.title}
                className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-2">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-feature">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">
                Infrastructure Projects
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-secondary mb-2">20+</div>
              <div className="text-muted-foreground">Telecom Rollouts</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">10+</div>
              <div className="text-muted-foreground">Utility Projects</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">25+</div>
              <div className="text-muted-foreground">Engineering Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-hero text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">
                Let's Discuss Your Industry Needs
              </h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Every industry has unique challenges. Let us show you how our
                platform can be tailored to yours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="hero"
                  size="lg"
                  asChild
                  className="bg-white text-primary hover:bg-white/90"
                >
                  <Link to="/contact">Schedule Consultation</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  <Link to="/demo">View Product Demo</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Industries;
