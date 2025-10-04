import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Shield, Award, Users, Zap } from "lucide-react";
import heroImage from "@/assets/hero-oil-rig.jpg";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: "25+", label: "Years Experience", icon: Award },
    { number: "500+", label: "Projects Completed", icon: Shield },
    { number: "50+", label: "Expert Team", icon: Users },
    { number: "24/7", label: "Support Available", icon: Zap },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-pattern">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Oil rig platform" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
            <div className="space-y-6">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Shield className="h-4 w-4 mr-2" />
                Trusted Oil & Gas Partner
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Engineering
                <span className="text-gradient block">Excellence</span>
                <span className="text-gradient-accent">Delivered</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Platinum Oilwell Service Limited provides world-class engineering, marine logistics, and offshore solutions across Nigeria and West Africa. Your trusted partner for industrial excellence.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group glow-effect">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Play className="mr-2 h-5 w-5" />
                Watch Our Story
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={index} 
                    className={`text-center space-y-2 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex justify-center mb-2">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-foreground count-up">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className={`relative ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-card border border-border rounded-xl p-4 shadow-lg animate-float">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">ISO</div>
                  <div className="text-xs text-muted-foreground">Certified</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 w-32 h-24 bg-card border border-border rounded-xl p-4 shadow-lg animate-float" style={{ animationDelay: '2s' }}>
                <div className="text-center">
                  <div className="text-xl font-bold text-accent">24/7</div>
                  <div className="text-xs text-muted-foreground">Emergency Response</div>
                </div>
              </div>

              {/* Main Visual */}
              <div className="relative bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 backdrop-blur-sm border border-primary/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-card/80 rounded-lg p-4 text-center border border-border">
                    <div className="text-2xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">Projects</div>
                  </div>
                  <div className="bg-card/80 rounded-lg p-4 text-center border border-border">
                    <div className="text-2xl font-bold text-accent">25+</div>
                    <div className="text-sm text-muted-foreground">Years</div>
                  </div>
                  <div className="bg-card/80 rounded-lg p-4 text-center border border-border">
                    <div className="text-2xl font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground">Safety</div>
                  </div>
                  <div className="bg-card/80 rounded-lg p-4 text-center border border-border">
                    <div className="text-2xl font-bold text-accent">24/7</div>
                    <div className="text-sm text-muted-foreground">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;