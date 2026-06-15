---
name: Nectar of Hung Yen
colors:
  surface: '#fcf9f3'
  surface-dim: '#dcdad4'
  surface-bright: '#fcf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ed'
  surface-container: '#f0eee8'
  surface-container-high: '#ebe8e2'
  surface-container-highest: '#e5e2dc'
  on-surface: '#1c1c18'
  on-surface-variant: '#514533'
  inverse-surface: '#31312d'
  inverse-on-surface: '#f3f0ea'
  outline: '#847560'
  outline-variant: '#d6c4ac'
  surface-tint: '#7f5700'
  primary: '#7f5700'
  on-primary: '#ffffff'
  primary-container: '#f2a900'
  on-primary-container: '#614200'
  inverse-primary: '#ffba3b'
  secondary: '#9a4600'
  on-secondary: '#ffffff'
  secondary-container: '#fd8a3e'
  on-secondary-container: '#672c00'
  tertiary: '#496639'
  on-tertiary: '#ffffff'
  tertiary-container: '#a0c18c'
  on-tertiary-container: '#334f25'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdead'
  primary-fixed-dim: '#ffba3b'
  on-primary-fixed: '#281900'
  on-primary-fixed-variant: '#604100'
  secondary-fixed: '#ffdbc9'
  secondary-fixed-dim: '#ffb68d'
  on-secondary-fixed: '#321200'
  on-secondary-fixed-variant: '#763400'
  tertiary-fixed: '#caedb4'
  tertiary-fixed-dim: '#afd09a'
  on-tertiary-fixed: '#072100'
  on-tertiary-fixed-variant: '#324e24'
  background: '#fcf9f3'
  on-background: '#1c1c18'
  surface-variant: '#e5e2dc'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter-desktop: 24px
  margin-desktop: 80px
  gutter-mobile: 16px
  margin-mobile: 20px
---

## Brand & Style
The design system focuses on the organic warmth of traditional beekeeping combined with a clean, contemporary e-commerce aesthetic. It targets health-conscious families and gift-buyers who value transparency, origin, and natural purity.

The visual style is **Corporate / Modern with Tactile accents**. It balances the efficiency of a digital marketplace with the artisanal feel of the "Chú Ưng" brand. The UI should evoke feelings of trust, vitality, and sunshine through high-brightness backgrounds and rich, honey-toned accents. Layouts prioritize clarity, using generous whitespace to symbolize "clean production" and high-quality lifestyle photography of longan orchards to ground the digital experience in nature.

## Colors
The palette is derived from the lifecycle of honey and the longan orchards of Hung Yen.
- **Primary (Honey Gold):** A vibrant, energetic yellow-gold used for primary actions, badges, and highlights.
- **Secondary (Amber):** A deeper, burnt-orange tone used for secondary buttons and to provide contrast against the gold.
- **Tertiary (Leaf Green):** A soft, desaturated green representing the natural environment; used for organic certifications and "In Stock" indicators.
- **Neutral (Porcelain & Earth):** The base is a warm porcelain white (#F9F6F0) to avoid the clinical feel of pure white. Text is set in a deep Charcoal-Brown (#2D2926) rather than black to maintain softness.

## Typography
The system utilizes **Plus Jakarta Sans** for its friendly, rounded geometry which mirrors the organic shapes of honey drops. It provides high legibility for product descriptions while feeling modern. **Work Sans** is used for utility labels and technical data (e.g., nutritional facts, weight) to provide a grounded, professional contrast. Headlines should use tighter letter-spacing to appear more impactful and cohesive.

## Layout & Spacing
The layout follows a **Fluid Grid** system based on an 8px root unit. 
- **Desktop:** 12-column grid with wide margins to create a premium, editorial feel. 
- **Mobile:** 4-column grid with reduced margins to maximize screen real estate for product imagery. 
Vertical rhythm is strictly maintained using multiples of 8px (16, 24, 32, 64) to ensure a balanced distribution of "breathing room" between sections.

## Elevation & Depth
This design system uses **Tonal Layers** and **Ambient Shadows** to create a soft, inviting depth. 
- **Level 1 (Base):** Porcelain white surfaces.
- **Level 2 (Cards):** Subtle white backgrounds with a soft, warm-tinted shadow (Primary color at 5% opacity, 12px blur) to make products "pop" off the page.
- **Level 3 (Modals/Popovers):** Higher elevation with a 20% backdrop blur (Glassmorphism) to maintain the "light and airy" orchard atmosphere even when displaying complex information.
- Avoid harsh black shadows; always use a hint of the Secondary Amber in the shadow cast to maintain the warm aesthetic.

## Shapes
The shape language is defined by **Rounded (0.5rem base)** corners. This reflects the viscous, fluid nature of honey. 
- **Buttons and Inputs:** Use 0.5rem (8px) for a modern, approachable feel.
- **Product Image Containers:** Use 1rem (16px) to soften the photography.
- **Featured Promo Cards:** Can use 1.5rem (24px) to stand out as distinct "blobs" of content. 
Icons should be stroke-based with rounded terminals, never sharp or jagged.

## Components
- **Buttons:** Primary buttons are Solid Honey Gold with white text. Secondary buttons use an Amber outline. Hover states involve a slight "lift" (shadow increase) rather than a drastic color change.
- **Chips:** Used for categories (e.g., "Hoa Nhãn", "Nguyên Chất"). These use the Tertiary Leaf Green background at 10% opacity with dark green text.
- **Input Fields:** Soft porcelain backgrounds with an Amber border focus state. Labels are positioned above the field in Work Sans.
- **Cards:** Product cards feature a full-bleed image at the top, a 16px padding container for text below, and a subtle "Add to Cart" floating icon button in the bottom right corner.
- **Lists:** Ingredient or benefit lists should use custom "Honeycomb" or "Leaf" icons as bullet points to reinforce the brand story.
- **Progressive Disclosure:** Use accordions for "Process" or "Origin" details to keep the initial view clean and focused on high-energy imagery.