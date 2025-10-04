import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Wrench, 
  Ship, 
  Zap, 
  Leaf, 
  Shield, 
  Settings,
  ArrowRight,
  ArrowUpRight,
  Building,
  ChefHat,
  HardHat
} from "lucide-react";

const ServicesPreview = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      icon: Wrench,
      title: "Engineering & Construction",
      description: "Complete EPC solutions for oil & gas infrastructure with world-class engineering standards.",
      features: ["Design & Engineering", "Project Management", "Quality Assurance"],
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: Ship,
      title: "Marine Logistics",
      description: "Comprehensive vessel chartering and offshore support services across West Africa.",
      features: ["Vessel Chartering", "Marine Operations", "Logistics Support"],
      gradient: "from-primary/20 to-blue-500/20"
    },
    {
      icon: Zap,
      title: "Pipeline Solutions",
      description: "Advanced pipeline reinforcement and maintenance with 3X Engineering precision.",
      features: ["Pipeline Repair", "Leak Sealing", "Maintenance"],
      gradient: "from-accent/20 to-yellow-500/20"
    },
    {
      icon: Leaf,
      title: "Environmental Services",
      description: "Comprehensive environmental solutions and sustainable industrial practices.",
      features: ["Environmental Cleaning", "Waste Management", "Compliance"],
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: Shield,
      title: "Offshore Support",
      description: "24/7 offshore facility maintenance and emergency response services.",
      features: ["Facility Maintenance", "Emergency Response", "Safety Management"],
      gradient: "from-red-500/20 to-orange-500/20"
    },
    {
      icon: Settings,
      title: "Equipment Solutions",
      description: "Valve automation, leak sealing, and industrial equipment leasing services.",
      features: ["Valve Automation", "Equipment Leasing", "Technical Support"],
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: Building,
      title: "Real Estate & Property",
      description: "Comprehensive property development and real estate investment solutions.",
      features: ["Property Development", "Real Estate Investment", "Project Management"],
      gradient: "from-indigo-500/20 to-purple-500/20"
    },
    {
      icon: HardHat,
      title: "Construction Services",
      description: "Complete construction and building services with quality assurance.",
      features: ["Building Construction", "Civil Engineering", "Renovation Services"],
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      icon: ChefHat,
      title: "Catering Services",
      description: "Premium catering with Continental & African delicacies for all occasions.",
      features: ["Continental Cuisine", "African Delicacies", "Event Catering"],
      gradient: "from-amber-500/20 to-orange-500/20"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <Settings className="h-4 w-4 mr-2" />
            Our Expertise
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Comprehensive
            <span className="text-gradient block">Oil & Gas Solutions</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From engineering and construction to marine logistics and environmental services, 
            we deliver integrated solutions that drive industrial excellence across West Africa.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <Card
                key={index}
                className={`relative overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group ${
                  isHovered ? 'scale-105 shadow-primary' : ''
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CardContent className="p-6 h-full">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  <div className="relative z-10 h-full flex flex-col">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300`}>
                      <Icon className={`h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Learn More Link */}
                    <div className="pt-4 mt-auto">
                      <Link 
                        to="/services"
                        className="inline-flex items-center text-sm font-medium text-primary hover:text-primary-glow transition-colors group/link"
                      >
                        Learn More
                        <ArrowUpRight className="ml-1 h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/services">
            <Button size="lg" variant="outline" className="group">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;