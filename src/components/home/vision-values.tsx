import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Eye, 
  Target, 
  Heart, 
  Shield, 
  Lightbulb, 
  Users,
  ArrowLeft,
  ArrowRight
} from "lucide-react";

const VisionValues = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const slides = [
    {
      icon: Eye,
      title: "Our Vision",
      subtitle: "Leading the Future",
      description: "To be the premier oil and gas service provider across West Africa, recognized for our innovative solutions, unwavering commitment to safety, and exceptional delivery standards.",
      gradient: "from-primary/20 to-blue-500/20",
      highlights: ["Industry Leadership", "Innovation Excellence", "Regional Expansion"]
    },
    {
      icon: Target,
      title: "Our Mission",
      subtitle: "Excellence in Action",
      description: "To deliver world-class engineering, marine logistics, and offshore solutions that exceed client expectations while maintaining the highest standards of safety, quality, and environmental responsibility.",
      gradient: "from-accent/20 to-yellow-500/20",
      highlights: ["Client Excellence", "Safety First", "Quality Assurance"]
    },
    {
      icon: Heart,
      title: "Our Values",
      subtitle: "What Drives Us",
      description: "Integrity, Innovation, and Impact guide everything we do. We believe in building lasting partnerships through transparent communication, cutting-edge solutions, and measurable results.",
      gradient: "from-green-500/20 to-emerald-500/20",
      highlights: ["Integrity", "Innovation", "Impact"]
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Zero incidents policy with comprehensive QHSE standards"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Cutting-edge technology and creative problem-solving"
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Building lasting relationships through trust and excellence"
    }
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlay(false);
  };

  const currentSlideData = slides[currentSlide];
  const Icon = currentSlideData.icon;

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Our
            <span className="text-gradient"> Foundation</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built on decades of experience and unwavering commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main Vision/Mission/Values Slider */}
          <div className="lg:col-span-2">
            <Card className="relative overflow-hidden border border-border/50 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="relative h-96 flex items-center">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${currentSlideData.gradient} opacity-50`} />
                  
                  {/* Content */}
                  <div className="relative z-10 p-8 w-full">
                    <div className="space-y-6">
                      {/* Icon and Title */}
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                            {currentSlideData.title}
                          </h3>
                          <p className="text-primary font-medium">
                            {currentSlideData.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                        {currentSlideData.description}
                      </p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-3">
                        {currentSlideData.highlights.map((highlight, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-full bg-background/80 hover:bg-background"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-full bg-background/80 hover:bg-background"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-4 flex space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentSlide(index);
                        setIsAutoPlay(false);
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'bg-primary' 
                          : 'bg-primary/30 hover:bg-primary/50'
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Core Values */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">Core Values</h3>
            {values.map((value, index) => {
              const ValueIcon = value.icon;
              return (
                <Card 
                  key={index}
                  className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <ValueIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                          {value.title}
                        </h4>
                        <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionValues;