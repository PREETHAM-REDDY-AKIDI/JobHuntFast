# Virtual Wardrobe Application - Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based Design inspired by fashion and lifestyle apps like Pinterest, ASOS, and Stitch Fix, combined with modern fitness/health apps for body measurement interfaces.

**Key Design Principles**:
- Visual-first experience showcasing fashion and style
- Clean, sophisticated aesthetic that builds trust for personal styling
- Intuitive user journey from onboarding to outfit recommendations
- Performance-optimized for fast loading on all devices

## Core Design Elements

### A. Color Palette
**Primary Colors**:
- Light Mode: 320 15% 25% (deep plum for sophistication)
- Dark Mode: 320 20% 85% (soft lavender for elegance)

**Secondary Colors**:
- Neutral base: 220 10% 95% (light) / 220 15% 15% (dark)
- Accent: 45 85% 60% (warm gold for premium feel)

**Background Treatments**: Subtle gradients from primary to neutral tones in hero sections, clean whites/dark grays for content areas.

### B. Typography
- **Primary**: Inter or Poppins via Google Fonts
- **Headings**: 600-700 weight, large sizes for impact
- **Body**: 400-500 weight, optimized for readability
- **Accent**: 300 weight for elegant secondary text

### C. Layout System
**Spacing**: Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Compact spacing (2-4) for form elements
- Medium spacing (6-8) for component separation  
- Large spacing (12-16) for section breaks

### D. Component Library

**Navigation**: Clean horizontal nav with logo, main sections, and user profile
**Forms**: Multi-step wizards for onboarding with progress indicators
**Cards**: Fashion-focused cards with image overlays and quick actions
**Buttons**: Primary (filled), secondary (outline), and text variants
**Data Display**: Grid layouts for outfit suggestions, list views for measurements
**Overlays**: Modal dialogs for outfit details and styling tips

## Key Features & Layout

### Landing Page (Marketing)
- **Hero Section**: Large hero image showcasing diverse fashion styles with overlaid headline and CTA
- **Value Proposition**: Three-column layout highlighting personalization, fit, and styling features
- **Social Proof**: Customer testimonials with before/after styling photos
- **CTA Section**: Simple signup form with style quiz preview

### Application Interface
- **Onboarding Flow**: Step-by-step measurement input with visual guides
- **Dashboard**: Personalized outfit recommendations in card grid layout
- **Wardrobe View**: Virtual closet with categorized clothing items
- **Styling Tips**: Face analysis results with grooming recommendations
- **Occasion Planner**: Event-based outfit suggestions with weather integration

## Images
- **Hero Image**: Diverse models showcasing various fashion styles and occasions
- **Feature Images**: Lifestyle photography showing measurement process and styling results
- **Product Images**: High-quality clothing items and accessories
- **Before/After**: Styling transformation examples for social proof
- **Guide Images**: Visual measurement guides and face shape illustrations

## Performance Considerations
- Lazy loading for outfit images
- Progressive image loading with low-quality placeholders
- Optimized image formats (WebP with fallbacks)
- Component-based loading for smooth interactions
- Local storage for user preferences and measurements

## Accessibility & Responsiveness
- Consistent dark mode implementation across all components
- Mobile-first responsive design with touch-friendly interactions
- High contrast ratios for text readability
- Alternative text for all fashion and styling images
- Keyboard navigation support for all interactive elements