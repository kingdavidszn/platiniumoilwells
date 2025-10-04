import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Award, 
  Leaf, 
  Users, 
  AlertTriangle,
  CheckCircle,
  Target,
  FileText,
  TrendingUp,
  Clock,
  BarChart
} from "lucide-react";

const QHSE = () => {
  const certifications = [
    {
      title: "ISO 9001:2015",
      description: "Quality Management System",
      issuer: "International Organization for Standardization",
      validUntil: "2025",
      status: "Active"
    },
    {
      title: "ISO 14001:2015", 
      description: "Environmental Management System",
      issuer: "International Organization for Standardization",
      validUntil: "2025",
      status: "Active"
    },
    {
      title: "ISO 45001:2018",
      description: "Occupational Health & Safety",
      issuer: "International Organization for Standardization", 
      validUntil: "2025",
      status: "Active"
    },
    {
      title: "OHSAS 18001",
      description: "Occupational Health & Safety Assessment",
      issuer: "British Standards Institution",
      validUntil: "2024",
      status: "Active"
    }
  ];

  const safetyStats = [
    {
      metric: "Lost Time Injuries",
      value: "0",
      period: "Last 5 Years",
      trend: "excellent",
      icon: Shield
    },
    {
      metric: "Safety Training Hours",
      value: "25,000+",
      period: "Annual",
      trend: "positive",
      icon: Users
    },
    {
      metric: "Environmental Incidents",
      value: "0", 
      period: "Last 3 Years",
      trend: "excellent",
      icon: Leaf
    },
    {
      metric: "Compliance Rate",
      value: "100%",
      period: "Current",
      trend: "excellent",
      icon: CheckCircle
    }
  ];

  const policies = [
    {
      title: "Health & Safety Policy",
      description: "Comprehensive framework for maintaining zero-harm workplace",
      lastUpdated: "January 2024",
      icon: Shield
    },
    {
      title: "Environmental Policy", 
      description: "Commitment to sustainable operations and environmental protection",
      lastUpdated: "December 2023",
      icon: Leaf
    },
    {
      title: "Quality Policy",
      description: "Ensuring excellence in all our services and deliverables",
      lastUpdated: "February 2024", 
      icon: Award
    },
    {
      title: "Emergency Response Plan",
      description: "24/7 emergency response protocols and procedures",
      lastUpdated: "March 2024",
      icon: AlertTriangle
    }
  ];

  const sustainabilityGoals = [
    {
      goal: "Carbon Footprint Reduction", 
      target: "50% by 2030",
      current: 32,
      description: "Reducing operational carbon emissions through technology and process optimization"
    },
    {
      goal: "Waste Reduction",
      target: "80% by 2027", 
      current: 65,
      description: "Minimizing waste generation and maximizing recycling and reuse"
    },
    {
      goal: "Water Conservation",
      target: "40% by 2026",
      current: 28,
      description: "Implementing water-saving technologies and processes"
    },
    {
      goal: "Local Content",
      target: "90% by 2025",
      current: 85,
      description: "Increasing Nigerian workforce and local supplier participation"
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
                <Shield className="h-4 w-4 mr-2" />
                QHSE Commitment
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Quality, Health, Safety &
                <span className="text-gradient block">Environment</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Our unwavering commitment to the highest standards of quality, health, safety, 
                and environmental protection drives everything we do. Zero harm is not just a goal—it's our culture.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">0</div>
                  <div className="text-sm text-muted-foreground">LTI in 5 Years</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-accent">100%</div>
                  <div className="text-sm text-muted-foreground">Compliance Rate</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">4</div>
                  <div className="text-sm text-muted-foreground">ISO Certifications</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-accent">25K+</div>
                  <div className="text-sm text-muted-foreground">Training Hours/Year</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Performance */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Safety
                <span className="text-gradient"> Performance</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our track record speaks for itself - delivering excellence without compromise
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {safetyStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card 
                    key={index}
                    className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                  >
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {stat.metric}
                        </h3>
                        <div className="text-3xl font-bold text-accent">{stat.value}</div>
                        <p className="text-muted-foreground text-sm">{stat.period}</p>
                      </div>

                      <div className="flex justify-center">
                        <Badge 
                          variant={stat.trend === "excellent" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {stat.trend === "excellent" ? "Excellent" : "Good"}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Industry
                <span className="text-gradient"> Certifications</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Maintaining the highest international standards through rigorous certification processes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {certifications.map((cert, index) => (
                <Card 
                  key={index}
                  className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Award className="h-8 w-8 text-primary" />
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                            {cert.title}
                          </h3>
                          <Badge variant="default" className="text-xs">
                            {cert.status}
                          </Badge>
                        </div>
                        
                        <p className="text-muted-foreground">{cert.description}</p>
                        
                        <div className="space-y-1 text-sm">
                          <div className="text-muted-foreground">
                            <strong>Issued by:</strong> {cert.issuer}
                          </div>
                          <div className="text-muted-foreground">
                            <strong>Valid until:</strong> {cert.validUntil}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Policies & Procedures */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Policies &
                <span className="text-gradient"> Procedures</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive frameworks ensuring consistent excellence across all operations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {policies.map((policy, index) => {
                const Icon = policy.icon;
                return (
                  <Card 
                    key={index}
                    className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                            {policy.title}
                          </h3>
                          <p className="text-muted-foreground text-sm">{policy.description}</p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>Updated: {policy.lastUpdated}</span>
                            </div>
                            <Button variant="ghost" size="sm" className="group/btn">
                              <FileText className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sustainability Goals */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Sustainability
                <span className="text-gradient"> Goals</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Committed to environmental stewardship and sustainable development across West Africa
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {sustainabilityGoals.map((goal, index) => (
                <Card 
                  key={index}
                  className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-foreground">{goal.goal}</h3>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-sm text-primary font-medium">{goal.target}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm">{goal.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground font-medium">{goal.current}%</span>
                      </div>
                      <Progress value={goal.current} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Response */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className="h-8 w-8 text-accent" />
                        <h2 className="text-3xl md:text-4xl font-bold">
                          Emergency
                          <span className="text-gradient"> Response</span>
                        </h2>
                      </div>
                      
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        Our 24/7 emergency response team is equipped with advanced technology and 
                        training to handle any situation swiftly and effectively.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="text-foreground">5-minute emergency response time</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="text-foreground">24/7 operations center</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="text-foreground">Helicopter deployment capability</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="text-foreground">Specialized emergency equipment</span>
                      </div>
                    </div>

                    <Button size="lg" className="glow-effect">
                      Emergency Hotline: +234 911 PLATINUM
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <Card className="text-center p-6 border border-border/50 bg-card/80">
                      <div className="text-3xl font-bold text-accent mb-2">5</div>
                      <div className="text-sm text-muted-foreground">Minutes Response</div>
                    </Card>
                    <Card className="text-center p-6 border border-border/50 bg-card/80">
                      <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                      <div className="text-sm text-muted-foreground">Operations</div>
                    </Card>
                    <Card className="text-center p-6 border border-border/50 bg-card/80">
                      <div className="text-3xl font-bold text-accent mb-2">100%</div>
                      <div className="text-sm text-muted-foreground">Success Rate</div>
                    </Card>
                    <Card className="text-center p-6 border border-border/50 bg-card/80">
                      <div className="text-3xl font-bold text-primary mb-2">50+</div>
                      <div className="text-sm text-muted-foreground">Response Team</div>
                    </Card>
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

export default QHSE;