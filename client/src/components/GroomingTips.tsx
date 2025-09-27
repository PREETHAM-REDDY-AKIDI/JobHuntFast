import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, User, Heart, Star } from "lucide-react";

interface GroomingTip {
  id: string;
  category: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  timeRequired: string;
}

interface GroomingTipsProps {
  faceShape: string;
  tips: GroomingTip[];
  onTipSave?: (tipId: string) => void;
}

export default function GroomingTips({ faceShape, tips, onTipSave }: GroomingTipsProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Grooming Tips for You
        </CardTitle>
        <div className="flex items-center gap-2">
          <User className="w-4 h-4" />
          <span className="text-sm text-muted-foreground">
            Face Shape: <Badge variant="outline" data-testid="badge-face-shape">{faceShape}</Badge>
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tips.map((tip) => (
            <Card key={tip.id} className="hover-elevate">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" data-testid={`badge-category-${tip.id}`}>
                      {tip.category}
                    </Badge>
                    <Badge 
                      className={getDifficultyColor(tip.difficulty)}
                      data-testid={`badge-difficulty-${tip.id}`}
                    >
                      {tip.difficulty}
                    </Badge>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    onClick={() => {
                      console.log('Tip saved:', tip.id);
                      onTipSave?.(tip.id);
                    }}
                    data-testid={`button-save-tip-${tip.id}`}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                
                <h4 className="font-medium mb-2" data-testid={`text-tip-title-${tip.id}`}>
                  {tip.title}
                </h4>
                
                <p className="text-sm text-muted-foreground mb-3" data-testid={`text-tip-description-${tip.id}`}>
                  {tip.description}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    <span data-testid={`text-time-${tip.id}`}>{tip.timeRequired}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-muted rounded-md">
          <p className="text-sm text-muted-foreground text-center">
            💡 These tips are personalized based on your face shape analysis. 
            Save your favorites for quick access!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}