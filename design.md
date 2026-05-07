# Marte — Design System

## Brand
Premium Georgian tech store. Sells speakers, phones, accessories.
Vibe: Apple-level polish × editorial boldness × local identity.

## Typography
- Display: `Syne` (Google Fonts) — ultra-bold, geometric, commanding
- Body: `DM Sans` — clean, modern, readable
- Mono: `JetBrains Mono` — specs, prices, codes
- Scale: 12/14/16/18/24/32/48/64/80/96px

## Colors
### Light Mode
- Background: `#FAFAFA` (warm off-white)
- Surface: `#FFFFFF`
- Foreground: `#0A0A0A`
- Muted: `#6B7280`
- Border: `#E5E7EB`

### Dark Mode
- Background: `#080808` (near-black, not pure)
- Surface: `#111111`
- Foreground: `#F5F5F5`
- Muted: `#888888`
- Border: `#1F1F1F`

### Accent (both modes)
- Primary: `#6366F1` (indigo)
- Secondary: `#8B5CF6` (violet)
- Gradient: `linear-gradient(135deg, #6366F1, #8B5CF6)`
- Hover glow: `rgba(99,102,241,0.3)`
- Success: `#10B981`
- Warning: `#F59E0B`
- Destructive: `#EF4444`

## Layout
- Max content width: 1400px
- Grid: 12-column
- Spacing scale: 4px base
- Asymmetric sections — break the grid intentionally
- Generous white/dark space — breathe

## Motion (Framer Motion)
- Page enter: staggered fade+slide-up (0.05s stagger)
- Cards: subtle scale(1.02) + shadow on hover
- Buttons: scale(0.97) on press
- Theme toggle: smooth 300ms
- Hero: floating animation loop (y: -10px, 3s ease-in-out)

## Components
- Buttons: sharp rounded (radius-md), gradient fill for primary
- Cards: thin border, backdrop-blur on dark
- Input: minimal underline style or thin border
- Badge: pill shape, semi-transparent bg
