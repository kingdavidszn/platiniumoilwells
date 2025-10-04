import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Linkedin, 
  Twitter, 
  Facebook,
  ArrowUpRight
} from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Engineering & Construction",
    "Marine Logistics",
    "Pipeline Solutions",
    "Environmental Services",
    "Offshore Support",
    "Equipment Leasing"
  ];

  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "QHSE Policy", path: "/qhse" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3">
              <img src={logo} alt="Platinum Oilwell Service" className="h-12 w-12" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground">Platinum Oilwell</span>
                <span className="text-sm text-muted-foreground">Service Limited</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Leading oil & gas service provider delivering innovative engineering solutions across Nigeria and West Africa. Your trusted partner for offshore, marine, and industrial excellence.
            </p>
            <div className="flex space-x-3">
                <a href="  https://www.linkedin.com/in/ibuomi-kalio-8b92634b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="sm" className="hover:text-primary">
                <Linkedin className="h-5 w-5" />
                </Button>
                </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    to="/services" 
                    className="text-muted-foreground text-sm hover:text-primary transition-colors flex items-center group"
                  >
                    <span>{service}</span>
                    <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors flex items-center group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  1234 Ikoyi Avenue<br />
                  Lagos Island, Lagos<br />
                  Nigeria
                </span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">+234 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">platinumgrp.llc@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <span className="text-muted-foreground">platinum.oilwellservices@gmail.com</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Stay Updated</h4>
              <div className="flex space-x-2">
                <Input 
                  placeholder="Your email" 
                  className="text-sm"
                />
                <Button size="sm" variant="default">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Platinum Oilwell Service Limited. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

