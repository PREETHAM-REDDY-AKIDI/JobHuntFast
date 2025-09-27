import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Share2, ShoppingBag } from "lucide-react";
import { useState } from "react";

interface OutfitItem {
  id: string;
  name: string;
  type: string;
  brand: string;
  price: number;
  image: string;
  color: string;
}

interface OutfitRecommendationProps {
  outfit: {
    id: string;
    title: string;
    occasion: string;
    style: string;
    items: OutfitItem[];
    totalPrice: number;
    image: string;
    suitabilityScore: number;
  };
  onLike?: (outfitId: string) => void;
  onShare?: (outfitId: string) => void;
}

export default function OutfitRecommendation({ outfit, onLike, onShare }: OutfitRecommendationProps) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    console.log('Outfit liked:', outfit.id);
    onLike?.(outfit.id);
  };

  const handleShare = () => {
    console.log('Outfit shared:', outfit.id);
    onShare?.(outfit.id);
  };

  return (
    <Card className="w-full max-w-sm hover-elevate">
      <div className="relative">
        <img
          src={outfit.image}
          alt={outfit.title}
          className="w-full h-64 object-cover rounded-t-md"
          data-testid={`img-outfit-${outfit.id}`}
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 bg-background/80 backdrop-blur-sm"
            onClick={handleLike}
            data-testid={`button-like-${outfit.id}`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-primary text-primary' : ''}`} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 bg-background/80 backdrop-blur-sm"
            onClick={handleShare}
            data-testid={`button-share-${outfit.id}`}
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-primary text-primary-foreground">
            {outfit.suitabilityScore}% Match
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-3">
        <CardTitle className="text-lg" data-testid={`text-outfit-title-${outfit.id}`}>
          {outfit.title}
        </CardTitle>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline" data-testid={`badge-occasion-${outfit.id}`}>
            {outfit.occasion}
          </Badge>
          <Badge variant="outline" data-testid={`badge-style-${outfit.id}`}>
            {outfit.style}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {outfit.items.slice(0, 4).map((item) => (
            <div key={item.id} className="flex items-center gap-2 text-sm">
              <div className={`w-3 h-3 rounded-full bg-${item.color}-400`}></div>
              <span className="text-muted-foreground truncate" data-testid={`text-item-${item.id}`}>
                {item.name}
              </span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t">
          <div>
            <p className="font-semibold" data-testid={`text-total-price-${outfit.id}`}>
              ${outfit.totalPrice}
            </p>
            <p className="text-sm text-muted-foreground">
              {outfit.items.length} items
            </p>
          </div>
          <Button 
            size="sm" 
            className="gap-2"
            onClick={() => console.log('Shop outfit:', outfit.id)}
            data-testid={`button-shop-${outfit.id}`}
          >
            <ShoppingBag className="w-4 h-4" />
            Shop Look
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}