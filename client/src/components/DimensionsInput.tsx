import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Ruler } from "lucide-react";

interface DimensionsData {
  height: string;
  weight: string;
  chest: string;
  waist: string;
  hips: string;
  bodyType: string;
  preferredFit: string;
}

interface DimensionsInputProps {
  onSubmit: (data: DimensionsData) => void;
}

export default function DimensionsInput({ onSubmit }: DimensionsInputProps) {
  const [formData, setFormData] = useState<DimensionsData>({
    height: "",
    weight: "",
    chest: "",
    waist: "",
    hips: "",
    bodyType: "",
    preferredFit: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Dimensions submitted:', formData);
    onSubmit(formData);
  };

  const handleInputChange = (field: keyof DimensionsData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          Body Measurements
        </CardTitle>
        <p className="text-muted-foreground">
          Enter your measurements for personalized fit recommendations
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height" className="flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                Height (cm)
              </Label>
              <Input
                id="height"
                type="number"
                placeholder="175"
                value={formData.height}
                onChange={(e) => handleInputChange('height', e.target.value)}
                data-testid="input-height"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="70"
                value={formData.weight}
                onChange={(e) => handleInputChange('weight', e.target.value)}
                data-testid="input-weight"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="chest">Chest (cm)</Label>
              <Input
                id="chest"
                type="number"
                placeholder="90"
                value={formData.chest}
                onChange={(e) => handleInputChange('chest', e.target.value)}
                data-testid="input-chest"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="waist">Waist (cm)</Label>
              <Input
                id="waist"
                type="number"
                placeholder="80"
                value={formData.waist}
                onChange={(e) => handleInputChange('waist', e.target.value)}
                data-testid="input-waist"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hips">Hips (cm)</Label>
              <Input
                id="hips"
                type="number"
                placeholder="95"
                value={formData.hips}
                onChange={(e) => handleInputChange('hips', e.target.value)}
                data-testid="input-hips"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Body Type</Label>
              <Select value={formData.bodyType} onValueChange={(value) => handleInputChange('bodyType', value)}>
                <SelectTrigger data-testid="select-body-type">
                  <SelectValue placeholder="Select your body type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rectangle">Rectangle</SelectItem>
                  <SelectItem value="apple">Apple</SelectItem>
                  <SelectItem value="pear">Pear</SelectItem>
                  <SelectItem value="hourglass">Hourglass</SelectItem>
                  <SelectItem value="inverted-triangle">Inverted Triangle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Preferred Fit</Label>
              <Select value={formData.preferredFit} onValueChange={(value) => handleInputChange('preferredFit', value)}>
                <SelectTrigger data-testid="select-preferred-fit">
                  <SelectValue placeholder="Select preferred fit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="slim">Slim Fit</SelectItem>
                  <SelectItem value="regular">Regular Fit</SelectItem>
                  <SelectItem value="relaxed">Relaxed Fit</SelectItem>
                  <SelectItem value="oversized">Oversized</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full" data-testid="button-submit-dimensions">
            Save Measurements
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}