import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, Plus, Shirt, ShirtIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ClothingItem {
  id: string;
  name: string;
  category: string;
  color: string;
  brand: string;
  season: string;
  image: string;
  lastWorn: string;
  favorite: boolean;
}

interface VirtualWardrobeProps {
  items: ClothingItem[];
  onAddItem?: () => void;
  onItemSelect?: (itemId: string) => void;
}

export default function VirtualWardrobe({ items, onAddItem, onItemSelect }: VirtualWardrobeProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "tops", "bottoms", "outerwear", "shoes", "accessories"];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "tops": return <Shirt className="w-4 h-4" />;
      case "bottoms": return <ShirtIcon className="w-4 h-4" />;
      default: return <Shirt className="w-4 h-4" />;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>My Virtual Wardrobe</span>
          <Button 
            onClick={() => {
              console.log('Add new item clicked');
              onAddItem?.();
            }}
            className="gap-2"
            data-testid="button-add-item"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </Button>
        </CardTitle>
        
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search your wardrobe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Button variant="outline" size="icon" data-testid="button-filter">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-6">
            {categories.map((category) => (
              <TabsTrigger 
                key={category} 
                value={category} 
                className="text-xs"
                data-testid={`tab-${category}`}
              >
                {category === "all" ? "All" : category.charAt(0).toUpperCase() + category.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value={selectedCategory} className="mt-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <Card 
                  key={item.id} 
                  className="hover-elevate cursor-pointer"
                  onClick={() => {
                    console.log('Item selected:', item.id);
                    onItemSelect?.(item.id);
                  }}
                  data-testid={`card-item-${item.id}`}
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-32 object-cover rounded-t-md"
                      data-testid={`img-item-${item.id}`}
                    />
                    {item.favorite && (
                      <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
                        ⭐
                      </Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-3">
                    <h4 className="font-medium text-sm mb-1" data-testid={`text-item-name-${item.id}`}>
                      {item.name}
                    </h4>
                    
                    <div className="flex items-center gap-1 mb-2">
                      {getCategoryIcon(item.category)}
                      <span className="text-xs text-muted-foreground">
                        {item.category}
                      </span>
                    </div>
                    
                    <div className="flex gap-1 flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        {item.color}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {item.season}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mt-2" data-testid={`text-last-worn-${item.id}`}>
                      Last worn: {item.lastWorn}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredItems.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground" data-testid="text-no-items">
                  No items found. Try adjusting your search or add new items to your wardrobe.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}