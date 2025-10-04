import { useState } from "react";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  MessageSquare,
  Users,
  Briefcase,
  AlertTriangle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
    urgent: false
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      service: "",
      message: "",
      urgent: false
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const offices = [
    {
      title: "Head Office - Lagos",
      address: "1234 Ikoyi Avenue, Lagos Island, Lagos, Nigeria",
      phone: "+234 123 456 7890",
      email: "platinumgrp.llc@gmail.com",
      hours: "Mon - Fri: 8:00 AM - 6:00 PM",
      isMain: true
    },
    {
      title: "Port Harcourt Office",
      address: "567 Aba Road, Port Harcourt, Rivers State, Nigeria",
      phone: "+234 123 456 7890",
      email: "platinumgrp.llc@gmail.com",
      hours: "Mon - Fri: 8:00 AM - 6:00 PM",
      isMain: false
    },
    {
      title: "Warri Operations Base",
      address: "890 Effurun Road, Warri, Delta State, Nigeria", 
      phone: "++234 123 456 7890",
      email: "platinumgrp.llc@gmail.com",
      hours: "24/7 Operations Center",
      isMain: false
    }
  ];

  const services = [
    "Engineering & Construction",
    "Marine Logistics",
    "Pipeline Solutions", 
    "Environmental Services",
    "Offshore Support",
    "Equipment Solutions",
    "Emergency Response",
    "Other"
  ];

  const quickContacts = [
    {
      icon: AlertTriangle,
      title: "Emergency Response",
      contact: "+234 911 PLATINUM",
      description: "24/7 emergency hotline for urgent situations",
      color: "text-red-500"
    },
    {
      icon: Briefcase,
      title: "Business Development",
      contact: "platinumgrp.llc@gmail.com",
      description: "New opportunities and partnerships",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Human Resources",
      contact: "platinumgrp.llc@gmail.com",
      description: "Career opportunities and recruitment",
      color: "text-accent"
    },
    {
      icon: MessageSquare,
      title: "General Inquiries", 
      contact: "platinumgrp.llc@gmail.com",
      description: "General information and support",
      color: "text-primary"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-hero-pattern">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <MessageSquare className="h-4 w-4 mr-2" />
                Get In Touch
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Let's
                <span className="text-gradient block">Connect</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Ready to discuss your next project? Our team of experts is here to provide 
                tailored solutions for your oil & gas operations across West Africa.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Emergency Response</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-accent">&lt;24hr</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">3</div>
                  <div className="text-sm text-muted-foreground">Office Locations</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Contacts */}
        <section className="py-16 bg-background border-b border-border/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickContacts.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <Card 
                    key={index}
                    className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                  >
                    <CardContent className="p-6 text-center space-y-4">
                      <div className={`w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors`}>
                        <Icon className={`h-6 w-6 ${contact.color}`} />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">{contact.title}</h3>
                        <div className={`font-bold ${contact.color}`}>{contact.contact}</div>
                        <p className="text-muted-foreground text-sm">{contact.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Office Info */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Send us a
                    <span className="text-gradient"> Message</span>
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </div>

                <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@company.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company</Label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your Company"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+234 123 456 7890"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">Service of Interest</Label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project requirements..."
                          rows={5}
                          required
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="urgent"
                          name="urgent"
                          checked={formData.urgent}
                          onChange={handleChange}
                          className="w-4 h-4 text-primary bg-background border-border rounded"
                        />
                        <Label htmlFor="urgent" className="text-sm">
                          This is an urgent request (emergency response required)
                        </Label>
                      </div>

                      <Button type="submit" size="lg" className="w-full glow-effect group">
                        Send Message
                        <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Office Locations */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Our
                    <span className="text-gradient"> Locations</span>
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Visit us at any of our strategic locations across Nigeria.
                  </p>
                </div>

                <div className="space-y-6">
                  {offices.map((office, index) => (
                    <Card 
                      key={index}
                      className={`border backdrop-blur-sm transition-all duration-300 hover:border-primary/50 ${
                        office.isMain 
                          ? 'border-primary/50 bg-primary/5' 
                          : 'border-border/50 bg-card/50'
                      }`}
                    >
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-start justify-between">
                          <h3 className="text-xl font-semibold text-foreground">
                            {office.title}
                          </h3>
                          {office.isMain && (
                            <Badge variant="default" className="text-xs">
                              Head Office
                            </Badge>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start space-x-3">
                            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground text-sm">{office.address}</span>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Phone className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground text-sm">{office.phone}</span>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground text-sm">{office.email}</span>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Clock className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground text-sm">{office.hours}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Map Placeholder */}
                <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                        <div className="text-muted-foreground">Interactive Map</div>
                        <div className="text-sm text-muted-foreground">
                          Click to view detailed location
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;