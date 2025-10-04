import { useEffect, useState } from "react";

const PartnersSlider = () => {
  const [isAnimating, setIsAnimating] = useState(true);

  // Mock partner logos - in real implementation, these would be actual partner logos
  const partners = [
    { name: "Shell Nigeria", logo: "🛢️" },
    { name: "Chevron Nigeria", logo: "⚡" },
    { name: "TotalEnergies", logo: "🔋" },
    { name: "ExxonMobil", logo: "🏭" },
    { name: "Nigerian National Petroleum", logo: "🇳🇬" },
    { name: "Addax Petroleum", logo: "⛽" },
    { name: "Seplat Energy", logo: "🌊" },
    { name: "Oando", logo: "🔧" },
    { name: "Conoil", logo: "🚢" },
    { name: "Waltersmith", logo: "⚙️" },
    { name: "Platform Petroleum", logo: "🏗️" },
    { name: "Niger Delta Petroleum", logo: "🛠️" }
  ];

  // Duplicate the array for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners];

  useEffect(() => {
    // Pause animation on hover would be handled by CSS
    const handleVisibilityChange = () => {
      setIsAnimating(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  return (
    <section className="py-16 bg-background border-y border-border/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Trusted by Industry
            <span className="text-gradient"> Leaders</span>
          </h2>
          <p className="text-muted-foreground">
            Partnering with major oil & gas companies across Nigeria and West Africa
          </p>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative overflow-hidden">
          <div className="flex space-x-8 md:space-x-12">
            <div 
              className={`flex space-x-8 md:space-x-12 ${isAnimating ? 'animate-slide' : ''}`}
              style={{
                animation: isAnimating ? 'infiniteScroll 30s linear infinite' : 'none'
              }}
            >
              {duplicatedPartners.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="flex-shrink-0 w-32 md:w-40 h-16 md:h-20 flex items-center justify-center group"
                >
                  <div className="w-full h-full flex items-center justify-center bg-card/50 border border-border/30 rounded-lg hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:bg-card">
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl mb-1 group-hover:scale-110 transition-transform">
                        {partner.logo}
                      </div>
                      <div className="text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {partner.name}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-background via-background/80 to-transparent pointer-events-none" />
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-primary">12+</div>
            <div className="text-sm text-muted-foreground">Major Partners</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-accent">500M+</div>
            <div className="text-sm text-muted-foreground">Project Value (USD)</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-primary">25+</div>
            <div className="text-sm text-muted-foreground">Years Partnership</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-accent">100%</div>
            <div className="text-sm text-muted-foreground">Client Satisfaction</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes infiniteScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-slide:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default PartnersSlider;