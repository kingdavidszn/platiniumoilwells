import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wrench, 
  Ship, 
  Zap, 
  Leaf, 
  Shield, 
  Settings,
  CheckCircle,
  ArrowRight,
  Clock,
  MapPin,
  Award,
  Building,
  Palette,
  Home,
  Bug,
  HardHat,
  ChefHat,
  MessageSquare,
  Users
} from "lucide-react";
import pipelineImage from "/src/assets/pipeline.jpg";
import marineImage from "/src/assets/marine-vessel.jpg";

const Services = () => {
  const services = [
    { 
      id: "epc",
      icon: Wrench,
      title: "Engineering, Procurement & Construction",
      description: "Complete EPC solutions for oil & gas infrastructure",
      image: pipelineImage,
      features: [
        "Front-End Engineering Design (FEED)",
        "Detailed Engineering & Design",
        "Project Management & Construction",
        "Quality Assurance & Control",
        "Commissioning & Start-up"
      ],
      capabilities: [
        "Offshore Platform Design",
        "Pipeline Engineering", 
        "Process Equipment Design",
        "Structural Engineering",
        "Instrumentation & Control"
      ],
      projects: "150+ EPC Projects Delivered"
    },
    {
      id: "marine",
      icon: Ship,
      title: "Vessel Chartering & Marine Logistics",
      description: "Comprehensive marine operations and logistics support",
      image: marineImage,
      features: [
        "Offshore Support Vessels (OSV)",
        "Platform Supply Vessels (PSV)",
        "Anchor Handling Tug Supply",
        "Crew Transfer Vessels",
        "Emergency Response Vessels"
      ],
      capabilities: [
        "24/7 Marine Operations",
        "Emergency Response",
        "Supply Chain Management",
        "Weather Routing",
        "Port Operations"
      ],
      projects: "200+ Marine Operations"
    },
    {
      id: "pipeline",
      icon: Zap,
      title: "Pipeline Reinforcement & 3X Engineering",
      description: "Advanced pipeline solutions and maintenance",
      image: pipelineImage,
      features: [
        "Emergency Leak Sealing",
        "Pipeline Reinforcement",
        "Composite Repair Systems",
        "Hot Tapping Services",
        "Pipeline Integrity Assessment"
      ],
      capabilities: [
        "Under-pressure Repairs",
        "5-minute Emergency Response",
        "80+ Bar Pressure Rating",
        "Subsea Pipeline Repair",
        "Onshore & Offshore Solutions"
      ],
      projects: "500+ Pipeline Repairs"
    },
    {
      id: "environmental",
      icon: Leaf,
      title: "Environmental & Cleaning Solutions",
      description: "Sustainable environmental services and compliance",
      image: marineImage,
      features: [
        "Oil Spill Response",
        "Environmental Remediation", 
        "Waste Management",
        "Water Treatment",
        "Air Quality Monitoring"
      ],
      capabilities: [
        "24/7 Emergency Response",
        "ISO 14001 Certified",
        "Advanced Equipment",
        "Trained Response Teams",
        "Regulatory Compliance"
      ],
      projects: "100+ Environmental Projects"
    },
    {
      id: "offshore",
      icon: Shield,
      title: "Facility Maintenance & Offshore Support",
      description: "Comprehensive offshore operations and maintenance",
      image: marineImage,
      features: [
        "Preventive Maintenance",
        "Corrective Maintenance",
        "Equipment Overhaul",
        "Safety System Maintenance",
        "Emergency Repairs"
      ],
      capabilities: [
        "24/7 Support Available",
        "Certified Technicians",
        "Equipment Inventory",
        "Rapid Response Teams",
        "Safety Compliance"
      ],
      projects: "300+ Maintenance Contracts"
    },
    {
      id: "automation",
      icon: Settings,
      title: "Valve Automation & Equipment Solutions",
      description: "Advanced automation and equipment services",
      image: pipelineImage,
      features: [
        "Valve Automation",
        "Control System Integration",
        "Equipment Leasing",
        "Technical Support",
        "Training Services"
      ],
      capabilities: [
        "Smart Valve Solutions",
        "Remote Monitoring",
        "Predictive Maintenance",
        "Equipment Financing",
        "Technical Training"
      ],
      projects: "250+ Automation Projects"
    },
    {
      id: "realestate",
      icon: Building,
      title: "Real Estate & Property Development",
      description: "Comprehensive property development and real estate solutions",
      image: pipelineImage,
      features: [
        "Property Development",
        "Real Estate Investment",
        "Project Management",
        "Property Valuation",
        "Site Planning & Development"
      ],
      capabilities: [
        "Commercial Properties",
        "Residential Developments",
        "Industrial Facilities",
        "Land Acquisition",
        "Property Management"
      ],
      projects: "50+ Property Projects"
    },
    {
      id: "interior",
      icon: Palette,
      title: "Interior Design & Furnishings",
      description: "Professional interior design and furnishing services",
      image: marineImage,
      features: [
        "Interior Design",
        "Space Planning",
        "Furniture Selection",
        "Color Consultation",
        "Project Coordination"
      ],
      capabilities: [
        "Office Interiors",
        "Residential Design",
        "Industrial Spaces",
        "Custom Furniture",
        "3D Visualization"
      ],
      projects: "100+ Design Projects"
    },
    {
      id: "facilities",
      icon: Home,
      title: "Facilities Management",
      description: "Comprehensive facilities management and maintenance services",
      image: pipelineImage,
      features: [
        "Facility Maintenance",
        "Asset Management",
        "Security Services",
        "Cleaning Services",
        "HVAC Management"
      ],
      capabilities: [
        "24/7 Operations",
        "Emergency Response",
        "Cost Optimization",
        "Compliance Management",
        "Vendor Management"
      ],
      projects: "200+ Facilities Managed"
    },
    {
      id: "fumigation",
      icon: Bug,
      title: "Fumigation & Pest Control",
      description: "Professional pest control and fumigation services",
      image: marineImage,
      features: [
        "Pest Control",
        "Fumigation Services",
        "Rodent Control",
        "Termite Treatment",
        "Preventive Measures"
      ],
      capabilities: [
        "Eco-Friendly Solutions",
        "Industrial Pest Control",
        "Residential Services",
        "Emergency Response",
        "Regular Maintenance"
      ],
      projects: "300+ Pest Control Projects"
    },
    {
      id: "construction",
      icon: HardHat,
      title: "Construction Services",
      description: "Complete construction and building services",
      image: pipelineImage,
      features: [
        "Building Construction",
        "Civil Engineering",
        "Renovation Services",
        "Project Management",
        "Quality Control"
      ],
      capabilities: [
        "Commercial Buildings",
        "Industrial Facilities",
        "Residential Projects",
        "Infrastructure Development",
        "Safety Compliance"
      ],
      projects: "150+ Construction Projects"
    },
    {
      id: "catering",
      icon: ChefHat,
      title: "Catering Services",
      description: "Premium catering with Continental & African delicacies",
      image: marineImage,
      features: [
        "Continental Cuisine",
        "African Delicacies",
        "Event Catering",
        "Corporate Meals",
        "Custom Menus"
      ],
      capabilities: [
        "Large Scale Events",
        "Daily Meal Services",
        "Special Dietary Requirements",
        "Professional Staff",
        "Quality Ingredients"
      ],
      projects: "500+ Events Catered"
    }
  ];

  const activeService = services[0];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-hero-pattern">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Settings className="h-4 w-4 mr-2" />
                Our Services
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Comprehensive
                <span className="text-gradient block">Oil & Gas</span>
                Solutions
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                From engineering and construction to marine logistics and environmental services, 
                we deliver integrated solutions that drive industrial excellence across West Africa.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 max-w-4xl mx-auto mt-16">
                <div className="text-center space-y-3 p-4">
                  <div className="text-3xl sm:text-4xl font-bold text-primary">12</div>
                  <div className="text-sm sm:text-base text-muted-foreground">Core Service Areas</div>
                </div>
                <div className="text-center space-y-3 p-4">
                  <div className="text-3xl sm:text-4xl font-bold text-accent">24/7</div>
                  <div className="text-sm sm:text-base text-muted-foreground">Emergency Response</div>
                </div>
                <div className="text-center space-y-3 p-4">
                  <div className="text-3xl sm:text-4xl font-bold text-primary">2000+</div>
                  <div className="text-sm sm:text-base text-muted-foreground">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Tabs */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="epc" className="w-full">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12 mb-16 gap-2 h-auto p-2">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <TabsTrigger 
                      key={service.id} 
                      value={service.id}
                      className="flex flex-col items-center space-y-2 p-3 sm:p-4 h-auto min-h-[80px] text-center"
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-center line-clamp-2 leading-tight">{service.title}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <TabsContent key={service.id} value={service.id} className="mt-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">
                      {/* Content */}
                      <div className="space-y-8">
                        <div className="space-y-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                              <Icon className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                              <h2 className="text-3xl font-bold text-foreground">{service.title}</h2>
                              <p className="text-primary font-medium">{service.description}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 sm:gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2">
                              <Award className="h-4 w-4 flex-shrink-0" />
                              <span>ISO Certified</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 flex-shrink-0" />
                              <span>24/7 Support</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-4 w-4 flex-shrink-0" />
                              <span>West Africa</span>
                            </div>
                          </div>
                        </div>

                        {/* Features & Capabilities */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                          <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-foreground">Key Features</h3>
                            <ul className="space-y-3">
                              {service.features.map((feature, index) => (
                                <li key={index} className="flex items-center space-x-3">
                                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                                  <span className="text-muted-foreground text-sm">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-foreground">Capabilities</h3>
                            <ul className="space-y-3">
                              {service.capabilities.map((capability, index) => (
                                <li key={index} className="flex items-center space-x-3">
                                  <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                                  <span className="text-muted-foreground text-sm">{capability}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Project Stats */}
                        <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold text-foreground">Track Record</h4>
                                <p className="text-2xl font-bold text-primary mt-1">{service.projects}</p>
                              </div>
                              <div className="text-right">
                                <Button variant="outline" className="group">
                                  View Case Studies
                                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Image */}
                      <div className="relative">
                        <img 
                          src={service.image}
                          alt={service.title}
                          className="w-full h-96 object-cover rounded-2xl shadow-primary"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent rounded-2xl" />
                        
                        {/* Overlay Info */}
                        <div className="absolute bottom-6 left-6 right-6">
                          <Card className="border border-border/50 bg-card/80 backdrop-blur-sm">
                            <CardContent className="p-4">
                              <div className="text-center">
                                <div className="text-lg font-bold text-primary">24/7</div>
                                <div className="text-sm text-muted-foreground">Emergency Response</div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        </section>

        {/* Feedback & Consultation Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Self Consultation */}
              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold">Self Consultation</h3>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      Get expert advice tailored to your specific needs. Our consultation services help you 
                      make informed decisions about your projects, operations, and strategic planning.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Technical Assessment</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Project Planning</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Cost Optimization</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Risk Assessment</span>
                      </div>
                    </div>
                    
                    <Button className="w-full">
                      Schedule Consultation
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Feedback Section */}
              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                        <MessageSquare className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="text-2xl font-bold">Share Your Feedback</h3>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      Your feedback helps us improve our services and deliver better solutions. 
                      Share your experience and suggestions with our team.
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Your Experience</label>
                        <textarea 
                          className="w-full mt-2 p-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground"
                          rows={4}
                          placeholder="Tell us about your experience with our services..."
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground">Rating</label>
                          <select className="w-full mt-2 p-3 rounded-lg border border-border bg-background text-foreground">
                            <option>5 Stars - Excellent</option>
                            <option>4 Stars - Very Good</option>
                            <option>3 Stars - Good</option>
                            <option>2 Stars - Fair</option>
                            <option>1 Star - Poor</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium text-foreground">Service</label>
                          <select className="w-full mt-2 p-3 rounded-lg border border-border bg-background text-foreground">
                            <option>EPC Services</option>
                            <option>Marine Logistics</option>
                            <option>Pipeline Solutions</option>
                            <option>Environmental Services</option>
                            <option>Catering Services</option>
                            <option>Construction</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full" variant="outline">
                      Submit Feedback
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Need a Custom
                    <span className="text-gradient"> Solution?</span>
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Our team of experts can design and deliver bespoke solutions 
                    tailored to your specific operational requirements.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="glow-effect">
                      Request Consultation
                    </Button>
                    <Button size="lg" variant="outline">
                      Download Service Brochure
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;