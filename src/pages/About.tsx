import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Award, 
  Users, 
  MapPin, 
  Calendar,
  Target,
  Briefcase,
  GraduationCap,
  Heart
} from "lucide-react";
import teamImage from "/src/assets/team.jpg";

const About = () => {
  const timeline = [
    {
      year: "1999",
      title: "Company Founded",
      description: "Established as a local engineering service provider in Lagos, Nigeria"
    },
    {
      year: "2005",
      title: "First Major Contract",
      description: "Secured first offshore platform maintenance contract with Shell Nigeria"
    },
    {
      year: "2010",
      title: "Regional Expansion",
      description: "Extended operations across West Africa with offices in Ghana and Cameroon"
    },
    {
      year: "2015",
      title: "ISO Certification",
      description: "Achieved ISO 9001, 14001, and OHSAS 18001 certifications"
    },
    {
      year: "2020",
      title: "Technology Innovation",
      description: "Launched advanced leak sealing technology and 3X Engineering solutions"
    },
    {
      year: "2024",
      title: "Industry Leadership",
      description: "Recognized as leading oil & gas service provider in West Africa"
    }
  ];

  const leadership = [
    {
      name: "Adebayo Okunola",
      position: "Chief Executive Officer",
      experience: "25+ years",
      education: "MSc Petroleum Engineering, University of Aberdeen",
      expertise: "Strategic Leadership, Oil & Gas Operations"
    },
    {
      name: "Funmi Adeyemi", 
      position: "Chief Operating Officer",
      experience: "20+ years",
      education: "MEng Chemical Engineering, Imperial College London",
      expertise: "Operations Management, Process Engineering"
    },
    {
      name: "Chinedu Okwu",
      position: "Head of Marine Operations",
      experience: "18+ years", 
      education: "MSc Marine Engineering, World Maritime University",
      expertise: "Marine Logistics, Offshore Operations"
    },
    {
      name: "Amina Hassan",
      position: "Head of QHSE",
      experience: "15+ years",
      education: "MSc Environmental Engineering, University of Lagos",
      expertise: "Safety Management, Environmental Compliance"
    }
  ];

  const impact = [
    {
      icon: Award,
      title: "Local Content Impact",
      value: "85%",
      description: "Nigerian workforce contributing to oil & gas sector development"
    },
    {
      icon: Users,
      title: "Employment Generated",
      value: "2,500+",
      description: "Direct and indirect jobs created across West Africa"
    },
    {
      icon: Target,
      title: "Safety Record",
      value: "Zero",
      description: "Lost time incidents in the last 5 years of operations"
    },
    {
      icon: Heart,
      title: "Community Investment",
      value: "$2M+",
      description: "Invested in education and infrastructure development"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-hero-pattern">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                    <Award className="h-4 w-4 mr-2" />
                    About Platinum Oilwell
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                    Building the
                    <span className="text-gradient block">Future</span>
                    of Energy
                  </h1>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    For over 25 years, Platinum Oilwell Service Limited has been at the forefront 
                    of oil and gas innovation in West Africa, delivering world-class engineering 
                    solutions that drive industrial excellence and sustainable development.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-primary">25+</div>
                    <div className="text-sm text-muted-foreground">Years of Excellence</div>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-accent">500+</div>
                    <div className="text-sm text-muted-foreground">Projects Delivered</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img 
                  src={teamImage}
                  alt="Platinum Oilwell Team"
                  className="w-full h-96 object-cover rounded-2xl shadow-primary"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Our
                <span className="text-gradient"> Journey</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A legacy of growth, innovation, and excellence spanning over two decades
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div 
                    key={index}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2 z-10" />
                    
                    {/* Content Card */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                      <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                        <CardContent className="p-6">
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl font-bold text-primary">{item.year}</span>
                              <Calendar className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                            <p className="text-muted-foreground">{item.description}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Leadership
                <span className="text-gradient"> Team</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experienced professionals driving innovation and excellence in the oil & gas industry
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {leadership.map((leader, index) => (
                <Card 
                  key={index}
                  className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                          <Users className="h-8 w-8 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                            {leader.name}
                          </h3>
                          <p className="text-primary font-medium">{leader.position}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <Briefcase className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{leader.experience} experience</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <GraduationCap className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <span className="text-muted-foreground">{leader.education}</span>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground text-sm">
                        <strong>Expertise:</strong> {leader.expertise}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Local Content Impact */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">
                Local Content &
                <span className="text-gradient"> Impact</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Contributing to Nigeria's industrial growth through local expertise, job creation, 
                and community development initiatives
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {impact.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card 
                    key={index}
                    className="text-center border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <div className="text-3xl font-bold text-accent">{item.value}</div>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" className="glow-effect">
                View Our Impact Report
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;