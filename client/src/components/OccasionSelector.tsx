import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Thermometer, MapPin } from "lucide-react";

interface Occasion {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
}

interface OccasionSelectorProps {
  onOccasionSelect: (occasion: string) => void;
}

const occasions: Occasion[] = [
  {
    id: "work",
    name: "Work",
    icon: <Calendar className="w-5 h-5" />,
    description: "Professional meetings and office wear"
  },
  {
    id: "casual",
    name: "Casual",
    icon: <Clock className="w-5 h-5" />,
    description: "Everyday comfort and relaxed outings"
  },
  {
    id: "formal",
    name: "Formal",
    icon: <Thermometer className="w-5 h-5" />,
    description: "Special events and elegant occasions"
  },
  {
    id: "workout",
    name: "Workout",
    icon: <MapPin className="w-5 h-5" />,
    description: "Active wear for fitness and sports"
  },
  {
    id: "date",
    name: "Date Night",
    icon: <Calendar className="w-5 h-5" />,
    description: "Romantic dinners and special dates"
  },
  {
    id: "travel",
    name: "Travel",
    icon: <MapPin className="w-5 h-5" />,
    description: "Comfortable and stylish travel outfits"
  }
];

export default function OccasionSelector({ onOccasionSelect }: OccasionSelectorProps) {
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");

  const handleOccasionClick = (occasionId: string) => {
    setSelectedOccasion(occasionId);
    console.log('Occasion selected:', occasionId);
    onOccasionSelect(occasionId);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>What's the Occasion?</CardTitle>
        <p className="text-muted-foreground">
          Select the type of event to get personalized outfit recommendations
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {occasions.map((occasion) => (
            <Button
              key={occasion.id}
              variant={selectedOccasion === occasion.id ? "default" : "outline"}
              className="h-auto p-4 flex flex-col items-start gap-3 hover-elevate"
              onClick={() => handleOccasionClick(occasion.id)}
              data-testid={`button-occasion-${occasion.id}`}
            >
              <div className="flex items-center gap-2 w-full">
                {occasion.icon}
                <span className="font-medium">{occasion.name}</span>
              </div>
              <p className="text-sm text-left opacity-80">
                {occasion.description}
              </p>
            </Button>
          ))}
        </div>
        
        {selectedOccasion && (
          <div className="mt-6 p-4 bg-muted rounded-md">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">Selected</Badge>
              <span className="font-medium" data-testid="text-selected-occasion">
                {occasions.find(o => o.id === selectedOccasion)?.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Perfect! We'll find outfits that match this occasion and your personal style.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}