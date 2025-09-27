import GroomingTips from '../GroomingTips';

export default function GroomingTipsExample() {
  //todo: remove mock functionality
  const mockTips = [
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
    },
    {
      id: "tip-3",
      category: "Beard Care",
      title: "Beard shaping for strong jawlines",
      description: "Keep the neckline clean and follow your natural jaw curve. Use beard oil daily to maintain healthy growth and shine.",
      difficulty: "Advanced" as const,
      timeRequired: "15 minutes"
    }
  ];

  return (
    <GroomingTips
      faceShape="Oval"
      tips={mockTips}
      onTipSave={(tipId) => console.log('Tip saved:', tipId)}
    />
  );
}