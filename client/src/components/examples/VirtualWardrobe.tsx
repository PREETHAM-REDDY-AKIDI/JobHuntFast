import VirtualWardrobe from '../VirtualWardrobe';
//todo: remove mock functionality
import wardrobeImage from '@assets/stock_images/fashion_wardrobe_clo_c5eb5032.jpg';

export default function VirtualWardrobeExample() {
  const mockItems = [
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
    },
    {
      id: "item-4",
      name: "Leather Loafers",
      category: "shoes",
      color: "Brown",
      brand: "Classic Footwear",
      season: "Spring/Summer",
      image: wardrobeImage,
      lastWorn: "3 days ago",
      favorite: false
    }
  ];

  return (
    <VirtualWardrobe
      items={mockItems}
      onAddItem={() => console.log('Add item clicked')}
      onItemSelect={(id) => console.log('Item selected:', id)}
    />
  );
}