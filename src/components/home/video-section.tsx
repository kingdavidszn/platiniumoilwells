import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Volume2, VolumeX, Maximize, Award, Users, Globe } from "lucide-react";
import marineImage from "@/assets/marine-vessel.jpg";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const capabilities = [
    {
      icon: Award,
      title: "Excellence",
      value: "ISO Certified",
      description: "International quality standards"
    },
    {
      icon: Users,
      title: "Expertise",
      value: "50+ Engineers",
      description: "Highly skilled professionals"
    },
    {
      icon: Globe,
      title: "Reach",
      value: "West Africa",
      description: "Regional coverage"
    }
  ];

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Video */}
          <div className="order-2 lg:order-1">
            <Card className="relative overflow-hidden border border-border/50 bg-card/30 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20">
                  {/* Video Thumbnail */}
                  <img 
                    src={marineImage}
                    alt="Platinum Oilwell Operations"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Button
                      size="lg"
                      variant="default"
                      className="w-16 h-16 rounded-full p-0 glow-effect group hover:scale-110 transition-transform"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      <Play className="h-8 w-8 ml-1 group-hover:scale-110 transition-transform" />
                    </Button>
                  </div>

                  {/* Video Controls (shown when playing) */}
                  {isPlaying && (
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setIsMuted(!isMuted)}
                          className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/70"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4 text-white" />
                          ) : (
                            <Volume2 className="h-4 w-4 text-white" />
                          )}
                        </Button>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/70"
                      >
                        <Maximize className="h-4 w-4 text-white" />
                      </Button>
                    </div>
                  )}

                  {/* Progress Bar (shown when playing) */}
                  {isPlaying && (
                    <div className="absolute bottom-0 left-0 right-0">
                      <div className="h-1 bg-black/30">
                        <div 
                          className="h-full bg-primary transition-all duration-1000 ease-linear"
                          style={{ width: '30%' }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Video Info */}
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-semibold text-foreground">
                Platinum Oilwell: Engineering Excellence in Action
              </h3>
              <p className="text-muted-foreground text-sm">
                See our offshore operations, marine logistics, and engineering capabilities 
                that make us the trusted partner for oil & gas companies across West Africa.
              </p>
              <div className="text-xs text-muted-foreground">
                Duration: 3:45 | Quality: 4K | Language: English/Local
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Play className="h-4 w-4 mr-2" />
                Company Overview
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                See Our
                <span className="text-gradient block">Capabilities</span>
                in Action
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                From offshore drilling platforms to marine logistics operations, witness 
                the precision, safety, and innovation that defines Platinum Oilwell Service Limited. 
                Our comprehensive video showcases real projects and the expertise that drives our success.
              </p>
            </div>

            {/* Capabilities Cards */}
            <div className="grid grid-cols-1 gap-4">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <Card 
                    key={index}
                    className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {capability.title}
                            </h4>
                            <span className="text-sm font-bold text-accent">
                              {capability.value}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm">
                            {capability.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Button size="lg" variant="outline" className="group">
                Download Company Profile
                <Award className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;