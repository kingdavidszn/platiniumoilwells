import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import HeroSection from "@/components/home/hero-section";
import ServicesPreview from "@/components/home/services-preview";
import VisionValues from "@/components/home/vision-values";
import PartnersSlider from "@/components/home/partners-slider";
import VideoSection from "@/components/home/video-section";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesPreview />
        <VisionValues />
        <PartnersSlider />
        <VideoSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;