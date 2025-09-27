import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Users, Zap } from "lucide-react";
//todo: remove mock functionality
import heroImage from '@assets/stock_images/diverse_people_weari_b48c14f0.jpg';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage}
          alt="Fashion and style inspiration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <Badge className="mb-6 bg-primary/90 text-primary-foreground backdrop-blur-sm">
          <Sparkles className="w-4 h-4 mr-2" />
          AI-Powered Fashion Assistant
        </Badge>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Your <span className="text-primary">Virtual Wardrobe</span><br />
          Personalized Style Assistant
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover fashion that fits your body, suits every occasion, and enhances your natural features with AI-powered recommendations.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 backdrop-blur-sm"
            onClick={() => {
              console.log('Get started clicked');
              onGetStarted();
            }}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-6 bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
            onClick={() => console.log('Learn more clicked')}
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="text-center bg-background/10 backdrop-blur-sm p-6 rounded-lg border border-white/10">
            <Users className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Body-Perfect Fit</h3>
            <p className="text-gray-200 text-sm">
              Enter your measurements for clothes that fit like they were made for you
            </p>
          </div>
          
          <div className="text-center bg-background/10 backdrop-blur-sm p-6 rounded-lg border border-white/10">
            <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Occasion-Ready</h3>
            <p className="text-gray-200 text-sm">
              Get perfect outfit suggestions for any event or occasion
            </p>
          </div>
          
          <div className="text-center bg-background/10 backdrop-blur-sm p-6 rounded-lg border border-white/10">
            <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Grooming Tips</h3>
            <p className="text-gray-200 text-sm">
              Personalized beauty advice based on your unique facial features
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}