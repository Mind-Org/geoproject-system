import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Lightbulb, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Precision",
      description:
        "We deliver accurate, reliable solutions that engineering teams can depend on.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Continuously advancing spatial technology to solve complex infrastructure challenges.",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "We work closely with clients to understand their needs and deliver tailored solutions.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Committed to the highest standards in software development and customer service.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            About Us
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Building the future of infrastructure project management through
            spatial intelligence
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center">Our Mission</h2>
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8 md:p-12">
                <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                  GeoProject Systems is dedicated to transforming how
                  infrastructure and engineering companies manage their
                  projects. We believe that by integrating spatial data with
                  project management workflows, teams can work smarter, faster,
                  and more collaboratively.
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Our spatially-enabled systems bring together GIS technology,
                  field operations, and real-time data to create unified digital
                  platforms that streamline project delivery from planning to
                  completion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">What We Do</h2>
            <div className="space-y-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-primary">
                    Spatially-Enabled Project Management
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We specialize in building custom project management systems
                    that integrate geographic information at their core. Our
                    platforms help engineering and utility teams visualize,
                    track, and manage infrastructure projects with unprecedented
                    clarity and control.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-secondary">
                    GIS & Custom Web Applications
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    From ArcGIS integration to custom mapping solutions, we
                    build web applications that bring spatial data to life. Our
                    solutions are designed to be intuitive for field teams while
                    providing powerful analytics for project managers and
                    executives.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-accent">
                    Serving Ireland & the UK
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Based in Ireland, we work with infrastructure, telecom, and
                    engineering companies across Ireland and the United Kingdom.
                    Our team understands the unique regulatory and operational
                    requirements of these markets and builds solutions that fit
                    local needs.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Focus */}
      <section className="py-20 bg-gradient-feature">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Our Technology Focus</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2 text-lg">GIS Integration</h3>
                  <p className="text-sm text-muted-foreground">
                    ArcGIS, Leaflet, and custom mapping solutions
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2 text-lg">Modern Web Stack</h3>
                  <p className="text-sm text-muted-foreground">
                    React, TypeScript, and cloud-native architecture
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2 text-lg">Data & Analytics</h3>
                  <p className="text-sm text-muted-foreground">
                    PostgreSQL, Power BI, and real-time dashboards
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-accent text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Ready to transform your infrastructure projects with spatial
                intelligence?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="hero"
                  size="lg"
                  asChild
                  className="bg-white text-primary hover:bg-white/90"
                >
                  <Link to="/contact">Get in Touch</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  <Link to="/demo">View Our Platform</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default About;
