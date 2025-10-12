import { Link } from "react-router-dom";
import { Mail, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-1">
            <div className="flex items-center space-x-1">
              <img
                src="/geoproject_logo1.png"
                alt="Keanduque Logo"
                className="h-7 w-auto"
              />
              <span className="text-md font-bold capitalize">
                GeoProject SYSTEMS
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Spatial Intelligence for Smarter Infrastructure
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/solutions"
                  className="hover:text-primary transition-colors"
                >
                  GIS Integration
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions"
                  className="hover:text-primary transition-colors"
                >
                  Project Management
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions"
                  className="hover:text-primary transition-colors"
                >
                  Field Operations
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions"
                  className="hover:text-primary transition-colors"
                >
                  Custom Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/about"
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/industries"
                  className="hover:text-primary transition-colors"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  to="/demo"
                  className="hover:text-primary transition-colors"
                >
                  Product Demo
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:info@geoproject-systems.com"
                  className="hover:text-primary transition-colors"
                >
                  info@geoproject-systems.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Linkedin className="h-4 w-4" />
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} GeoProject Systems. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
