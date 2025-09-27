import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Sparkles } from "lucide-react";

// Components
import HeroSection from "./components/HeroSection";
import DimensionsInput from "./components/DimensionsInput";
import OccasionSelector from "./components/OccasionSelector";
import OutfitRecommendation from "./components/OutfitRecommendation";
import VirtualWardrobe from "./components/VirtualWardrobe";
import GroomingTips from "./components/GroomingTips";
import ThemeToggle from "./components/ThemeToggle";

//todo: remove mock functionality
import mockOutfitImage1 from '@assets/stock_images/modern_stylish_cloth_6b8aca7d.jpg';
import mockOutfitImage2 from '@assets/stock_images/modern_stylish_cloth_7f0b7beb.jpg';
import mockOutfitImage3 from '@assets/stock_images/modern_stylish_cloth_7be41f2f.jpg';
import wardrobeImage from '@assets/stock_images/fashion_wardrobe_clo_c5eb5032.jpg';

interface AppState {
  currentStep: 'hero' | 'dimensions' | 'occasion' | 'recommendations' | 'wardrobe' | 'grooming';
  userDimensions: any;
  selectedOccasion: string;
}

function VirtualWardrobeApp() {
  const [appState, setAppState] = useState<AppState>({
    currentStep: 'hero',
    userDimensions: null,
    selectedOccasion: ''
  });

  // Mock data for recommendations - todo: remove mock functionality
  const mockOutfits = [
    {
      id: "outfit-1",
      title: "Business Casual Elegance",
      occasion: "Work",
      style: "Professional",
      suitabilityScore: 92,
      totalPrice: 185,
      image: mockOutfitImage1,
      items: [
        { id: "1", name: "Blazer", type: "jacket", brand: "Premium", price: 80, image: "", color: "navy" },
        { id: "2", name: "Trousers", type: "bottoms", brand: "Classic", price: 45, image: "", color: "charcoal" },
        { id: "3", name: "Shirt", type: "top", brand: "Essential", price: 35, image: "", color: "white" },
        { id: "4", name: "Shoes", type: "footwear", brand: "Luxury", price: 25, image: "", color: "black" }
      ]
    },
    {
      id: "outfit-2",
      title: "Casual Weekend Vibes",
      occasion: "Casual",
      style: "Relaxed",
      suitabilityScore: 88,
      totalPrice: 120,
      image: mockOutfitImage2,
      items: [
        { id: "5", name: "T-Shirt", type: "top", brand: "Comfort", price: 25, image: "", color: "blue" },
        { id: "6", name: "Jeans", type: "bottoms", brand: "Denim Co", price: 55, image: "", color: "dark-blue" },
        { id: "7", name: "Sneakers", type: "footwear", brand: "Sport", price: 40, image: "", color: "white" }
      ]
    },
    {
      id: "outfit-3",
      title: "Evening Formal",
      occasion: "Formal",
      style: "Elegant",
      suitabilityScore: 95,
      totalPrice: 350,
      image: mockOutfitImage3,
      items: [
        { id: "8", name: "Suit", type: "set", brand: "Luxury", price: 250, image: "", color: "black" },
        { id: "9", name: "Dress Shirt", type: "top", brand: "Premium", price: 60, image: "", color: "white" },
        { id: "10", name: "Dress Shoes", type: "footwear", brand: "Elite", price: 40, image: "", color: "black" }
      ]
    }
  ];

  const mockWardrobeItems = [
    {
      id: "item-1",
      name: "Classic White Shirt",
      category: "tops",
      color: "White",
      brand: "Premium Basics",
      season: "All Season",
      image: wardrobeImage,
      lastWorn: "2 days ago",
      favorite: true
    },
    {
      id: "item-2", 
      name: "Navy Blazer",
      category: "outerwear",
      color: "Navy",
      brand: "Business Elite",
      season: "Fall/Winter",
      image: wardrobeImage,
      lastWorn: "1 week ago",
      favorite: false
    },
    {
      id: "item-3",
      name: "Dark Jeans",
      category: "bottoms",
      color: "Indigo",
      brand: "Denim Co",
      season: "All Season",
      image: wardrobeImage,
      lastWorn: "Yesterday",
      favorite: true
    }
  ];

  const mockGroomingTips = [
    {
      id: "tip-1",
      category: "Hairstyle",
      title: "Side-swept fringe for oval faces",
      description: "A side-swept fringe creates natural flow and complements your facial structure perfectly. Use a lightweight styling cream for best results.",
      difficulty: "Easy" as const,
      timeRequired: "5 minutes"
    },
    {
      id: "tip-2", 
      category: "Skincare",
      title: "Morning routine for clear skin",
      description: "Start with a gentle cleanser, follow with vitamin C serum, and finish with SPF moisturizer. Consistency is key for lasting results.",
      difficulty: "Medium" as const,
      timeRequired: "10 minutes"
    }
  ];

  const handleGetStarted = () => {
    setAppState(prev => ({ ...prev, currentStep: 'dimensions' }));
  };

  const handleDimensionsSubmit = (data: any) => {
    setAppState(prev => ({ 
      ...prev, 
      currentStep: 'occasion',
      userDimensions: data 
    }));
  };

  const handleOccasionSelect = (occasion: string) => {
    setAppState(prev => ({ 
      ...prev, 
      currentStep: 'recommendations',
      selectedOccasion: occasion 
    }));
  };

  const handleBackToStep = (step: AppState['currentStep']) => {
    setAppState(prev => ({ ...prev, currentStep: step }));
  };

  const renderCurrentStep = () => {
    switch (appState.currentStep) {
      case 'hero':
        return <HeroSection onGetStarted={handleGetStarted} />;

      case 'dimensions':
        return (
          <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-4xl">
              <div className="mb-6 flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  onClick={() => handleBackToStep('hero')}
                  data-testid="button-back-to-hero"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <div>
                  <h2 className="text-2xl font-bold">Step 1: Your Measurements</h2>
                  <p className="text-muted-foreground">Help us find the perfect fit for you</p>
                </div>
              </div>
              <DimensionsInput onSubmit={handleDimensionsSubmit} />
            </div>
          </div>
        );

      case 'occasion':
        return (
          <div className="min-h-screen bg-background p-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6 flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  onClick={() => handleBackToStep('dimensions')}
                  data-testid="button-back-to-dimensions"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <div>
                  <h2 className="text-2xl font-bold">Step 2: Choose Your Occasion</h2>
                  <p className="text-muted-foreground">What are you dressing for today?</p>
                </div>
              </div>
              <OccasionSelector onOccasionSelect={handleOccasionSelect} />
            </div>
          </div>
        );

      case 'recommendations':
        return (
          <div className="min-h-screen bg-background p-4">
            <div className="max-w-7xl mx-auto">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button 
                    variant="ghost" 
                    onClick={() => handleBackToStep('occasion')}
                    data-testid="button-back-to-occasion"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <div>
                    <h2 className="text-2xl font-bold">Your Personalized Recommendations</h2>
                    <div className="flex items-center gap-2">
                      <p className="text-muted-foreground">Perfect outfits for</p>
                      <Badge variant="secondary">{appState.selectedOccasion}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleBackToStep('wardrobe')}
                    data-testid="button-view-wardrobe"
                  >
                    My Wardrobe
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleBackToStep('grooming')}
                    data-testid="button-view-grooming"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Grooming Tips
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockOutfits.map((outfit) => (
                  <OutfitRecommendation 
                    key={outfit.id} 
                    outfit={outfit}
                    onLike={(id) => console.log('Liked outfit:', id)}
                    onShare={(id) => console.log('Shared outfit:', id)}
                  />
                ))}
              </div>

              <Card className="mt-8">
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground">
                    💡 These recommendations are based on your measurements and the selected occasion. 
                    Like outfits to help us learn your style preferences!
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'wardrobe':
        return (
          <div className="min-h-screen bg-background p-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6 flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  onClick={() => handleBackToStep('recommendations')}
                  data-testid="button-back-to-recommendations"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Recommendations
                </Button>
                <div>
                  <h2 className="text-2xl font-bold">My Virtual Wardrobe</h2>
                  <p className="text-muted-foreground">Organize and manage your clothing collection</p>
                </div>
              </div>
              <VirtualWardrobe 
                items={mockWardrobeItems}
                onAddItem={() => console.log('Add new item')}
                onItemSelect={(id) => console.log('Item selected:', id)}
              />
            </div>
          </div>
        );

      case 'grooming':
        return (
          <div className="min-h-screen bg-background p-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6 flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  onClick={() => handleBackToStep('recommendations')}
                  data-testid="button-back-from-grooming"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Recommendations
                </Button>
                <div>
                  <h2 className="text-2xl font-bold">Personalized Grooming Tips</h2>
                  <p className="text-muted-foreground">Enhance your natural features with expert advice</p>
                </div>
              </div>
              <GroomingTips 
                faceShape="Oval"
                tips={mockGroomingTips}
                onTipSave={(id) => console.log('Tip saved:', id)}
              />
            </div>
          </div>
        );

      default:
        return <HeroSection onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Theme Toggle - Always visible */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      {renderCurrentStep()}
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={VirtualWardrobeApp} />
      <Route>
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Page Not Found</h1>
            <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;