import { useState } from "react";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Filter,
  Search,
  MapPin,
  Calendar,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { Input } from "@/components/ui/input";
import pipelineImage from "@/assets/pipeline.jpg";
import marineImage from "@/assets/marine-vessel.jpg";
import heroImage from "@/assets/hero-oil-rig.jpg";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "offshore", label: "Offshore" },
    { id: "pipeline", label: "Pipeline" },
    { id: "marine", label: "Marine" },
    { id: "environmental", label: "Environmental" },
    { id: "epc", label: "EPC" }
  ];

  const projects = [
    {
      id: 1,
      title: "Egina FPSO Maintenance Contract",
      client: "TotalEnergies",
      category: "offshore",
      location: "Lagos, Nigeria",
      year: "2023",
      duration: "18 months",
      value: "$45M",
      status: "Completed",
      image: heroImage,
      description: "Comprehensive maintenance and inspection services for the Egina Floating Production Storage and Offloading vessel, including structural integrity assessments and equipment overhauls.",
      challenges: [
        "Complex offshore logistics",
        "Weather-dependent operations",
        "Zero downtime requirement"
      ],
      solutions: [
        "24/7 maintenance schedule",
        "Advanced weather monitoring",
        "Redundant equipment systems"
      ],
      results: [
        "100% uptime achieved",
        "15% efficiency improvement",
        "Zero safety incidents"
      ],
      tags: ["Offshore", "FPSO", "Maintenance"]
    },
    {
      id: 2,
      title: "Trans-Niger Pipeline Emergency Repair",
      client: "Shell Nigeria",
      category: "pipeline",
      location: "Rivers State, Nigeria",
      year: "2023",
      duration: "72 hours",
      value: "$2.5M",
      status: "Completed",
      image: pipelineImage,
      description: "Emergency leak sealing and pipeline reinforcement using advanced 3X Engineering technology under 80+ bar pressure without production shutdown.",
      challenges: [
        "High pressure environment",
        "Remote location access",
        "Environmental sensitivity"
      ],
      solutions: [
        "3X composite repair system",
        "Helicopter deployment",
        "Environmental protection protocols"
      ],
      results: [
        "Leak sealed in 5 minutes",
        "No production downtime",
        "Environmental impact avoided"
      ],
      tags: ["Pipeline", "Emergency", "3X Engineering"]
    },
    {
      id: 3,
      title: "Brass Terminal Marine Operations",
      client: "Chevron Nigeria",
      category: "marine",
      location: "Bayelsa State, Nigeria", 
      year: "2022-2024",
      duration: "24 months",
      value: "$12M",
      status: "Ongoing",
      image: marineImage,
      description: "Comprehensive marine logistics support including vessel chartering, supply chain management, and emergency response services for offshore operations.",
      challenges: [
        "Shallow water navigation",
        "Seasonal weather patterns",
        "Multi-vessel coordination"
      ],
      solutions: [
        "Specialized shallow draft vessels",
        "Advanced weather routing",
        "Integrated fleet management"
      ],
      results: [
        "98% schedule adherence",
        "30% cost reduction",
        "Enhanced safety record"
      ],
      tags: ["Marine", "Logistics", "Operations"]
    },
    {
      id: 4,
      title: "Bonny Island Environmental Remediation",
      client: "Nigerian LNG",
      category: "environmental",
      location: "Rivers State, Nigeria",
      year: "2023",
      duration: "12 months", 
      value: "$8M",
      status: "Completed",
      image: marineImage,
      description: "Large-scale environmental cleanup and soil remediation project following industrial contamination, including groundwater treatment and ecosystem restoration.",
      challenges: [
        "Contaminated soil removal",
        "Groundwater treatment",
        "Ecosystem restoration"
      ],
      solutions: [
        "Bio-remediation technology",
        "Advanced soil treatment",
        "Phased restoration approach"
      ],
      results: [
        "95% contamination removed",
        "Groundwater quality restored",
        "Local ecosystem recovered"
      ],
      tags: ["Environmental", "Remediation", "Sustainability"]
    },
    {
      id: 5,
      title: "Akpo Field Development Project",
      client: "TotalEnergies",
      category: "epc", 
      location: "Offshore Nigeria",
      year: "2021-2023",
      duration: "30 months",
      value: "$85M",
      status: "Completed",
      image: heroImage,
      description: "Engineering, procurement, and construction of subsea infrastructure including manifolds, flowlines, and control systems for deepwater oil and gas production.",
      challenges: [
        "Deepwater installation",
        "Complex subsea systems",
        "Weather window constraints"
      ],
      solutions: [
        "Advanced ROV technology",
        "Modular installation approach",
        "Comprehensive weather planning"
      ],
      results: [
        "On-time delivery",
        "Under budget completion",
        "Exceeds production targets"
      ],
      tags: ["EPC", "Subsea", "Deepwater"]
    },
    {
      id: 6,
      title: "Escravos Gas Pipeline Integrity Assessment",
      client: "Chevron Nigeria",
      category: "pipeline",
      location: "Delta State, Nigeria",
      year: "2023",
      duration: "6 months",
      value: "$3.5M", 
      status: "Completed",
      image: pipelineImage,
      description: "Comprehensive pipeline integrity assessment using advanced inspection technologies including smart pigs, ultrasonic testing, and corrosion monitoring systems.",
      challenges: [
        "Aging pipeline infrastructure",
        "Corrosion assessment",
        "Continuous operation requirement"
      ],
      solutions: [
        "Smart pig inspection technology",
        "Real-time monitoring systems",
        "Predictive maintenance protocols"
      ],
      results: [
        "Complete integrity mapping",
        "Predictive maintenance plan",
        "Extended asset life"
      ],
      tags: ["Pipeline", "Integrity", "Assessment"]
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === "all" || project.category === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const stats = [
    { label: "Total Projects", value: "500+", icon: Award },
    { label: "Active Clients", value: "25+", icon: Users },
    { label: "Success Rate", value: "100%", icon: CheckCircle },
    { label: "Countries", value: "5", icon: MapPin }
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
                <Award className="h-4 w-4 mr-2" />
                Our Projects
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Delivering
                <span className="text-gradient block">Excellence</span>
                Across West Africa
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Explore our portfolio of successful projects spanning offshore operations, 
                pipeline solutions, marine logistics, and environmental services.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-12">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center space-y-2">
                      <Icon className="h-8 w-8 text-primary mx-auto" />
                      <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="py-8 bg-background border-b border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              {/* Filters */}
              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant={activeFilter === filter.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter(filter.id)}
                    className="text-sm"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    {filter.label}
                  </Button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <Card 
                  key={project.id}
                  className="overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="relative h-64">
                    <img 
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge 
                        variant={project.status === "Completed" ? "default" : "secondary"}
                        className="font-medium"
                      >
                        {project.status}
                      </Badge>
                    </div>

                    {/* Project Value */}
                    <div className="absolute bottom-4 left-4">
                      <div className="text-white font-bold text-lg">{project.value}</div>
                      <div className="text-white/80 text-sm">{project.duration}</div>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    {/* Header */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {project.title}
                        </h3>
                        <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-primary font-medium">{project.client}</p>
                    </div>

                    {/* Location and Year */}
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{project.year}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Results Preview */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-foreground text-sm">Key Results:</h4>
                      <ul className="space-y-1">
                        {project.results.slice(0, 2).map((result, index) => (
                          <li key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" />
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <div className="pt-2">
                      <Button variant="ghost" size="sm" className="group/btn p-0 h-auto">
                        View Case Study
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* No Results */}
            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <div className="text-muted-foreground text-lg">No projects found matching your criteria.</div>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setActiveFilter("all");
                    setSearchTerm("");
                  }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Ready to Start Your
                    <span className="text-gradient"> Next Project?</span>
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Let's discuss how our proven expertise can deliver exceptional 
                    results for your oil & gas operations.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="glow-effect">
                      Start Your Project
                    </Button>
                    <Button size="lg" variant="outline">
                      Download Portfolio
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

export default Projects;