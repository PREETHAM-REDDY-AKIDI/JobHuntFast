import OutfitRecommendation from '../OutfitRecommendation';
//todo: remove mock functionality
import mockOutfitImage from '@assets/stock_images/modern_stylish_cloth_6b8aca7d.jpg';

export default function OutfitRecommendationExample() {
  const mockOutfit = {
    id: "outfit-1",
    title: "Business Casual Elegance",
    occasion: "Work",
    style: "Professional",
    suitabilityScore: 92,
    totalPrice: 185,
    image: mockOutfitImage,
    items: [
      { id: "1", name: "Blazer", type: "jacket", brand: "Premium", price: 80, image: "", color: "navy" },
      { id: "2", name: "Trousers", type: "bottoms", brand: "Classic", price: 45, image: "", color: "charcoal" },
      { id: "3", name: "Shirt", type: "top", brand: "Essential", price: 35, image: "", color: "white" },
      { id: "4", name: "Shoes", type: "footwear", brand: "Luxury", price: 25, image: "", color: "black" }
    ]
  };

  return (
    <OutfitRecommendation
      outfit={mockOutfit}
      onLike={(id) => console.log('Liked outfit:', id)}
      onShare={(id) => console.log('Shared outfit:', id)}
    />
  );
}