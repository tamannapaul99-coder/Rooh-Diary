---
name: Emotional Sanctuary
colors:
  surface: '#fbf9f6'
  surface-dim: '#dbdad7'
  surface-bright: '#fbf9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f0'
  surface-container: '#efeeeb'
  surface-container-high: '#eae8e5'
  surface-container-highest: '#e4e2df'
  on-surface: '#1b1c1a'
  on-surface-variant: '#424843'
  inverse-surface: '#30312f'
  inverse-on-surface: '#f2f0ed'
  outline: '#727973'
  outline-variant: '#c2c8c1'
  surface-tint: '#476552'
  primary: '#476552'
  on-primary: '#ffffff'
  primary-container: '#7a9a85'
  on-primary-container: '#133121'
  inverse-primary: '#adceb8'
  secondary: '#635b71'
  on-secondary: '#ffffff'
  secondary-container: '#e7dbf6'
  on-secondary-container: '#675f76'
  tertiary: '#6b5c4c'
  on-tertiary: '#ffffff'
  tertiary-container: '#a28f7e'
  on-tertiary-container: '#35291c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c9ebd3'
  primary-fixed-dim: '#adceb8'
  on-primary-fixed: '#022112'
  on-primary-fixed-variant: '#2f4d3c'
  secondary-fixed: '#e9def9'
  secondary-fixed-dim: '#cdc2dc'
  on-secondary-fixed: '#1f182b'
  on-secondary-fixed-variant: '#4b4359'
  tertiary-fixed: '#f5dfcb'
  tertiary-fixed-dim: '#d8c3b0'
  on-tertiary-fixed: '#25190d'
  on-tertiary-fixed-variant: '#534436'
  background: '#fbf9f6'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2df'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 30px
    fontWeight: '500'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 42px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 26px
    fontWeight: '500'
    lineHeight: 34px
    letterSpacing: 0em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  headline-sm:
    fontFamily: Playfair Display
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
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
  quote:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '400'
    lineHeight: 34px
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes a quiet digital sanctuary engineered for introspection, emotional honesty, and uninhibited expression. Rejecting intrusive notifications, performative metrics, and sensory overload, the aesthetic leans into contemplative minimalism infused with organic, tactile warmth.

### Emotional Demeanor
- **Non-Judgmental & Calming:** The interface acts as an unhurried, listening surface. Layouts prioritize stillness and ample breathing room over information density.
- **Gentle Tactility:** Elements feature featherlight shadows, softened corners, and layered warm tones that evoke fine stationery, linen paper, and natural elements.
- **Private & Grounded:** Interactivity is deliberately subtle, avoiding aggressive micro-interactions in favor of smooth, meditative state transitions that validate the user's emotional state.

## Colors

The palette balances soothing botanical tones with comforting, earthy neutrals to cultivate tranquility and emotional safety.

### Functional Roles
- **Canvas Base (`#FAF8F5`):** Warm ivory that removes ocular glare and establishes a paper-like, intimate environment. Layered secondary backgrounds utilize `#F5F2EC`.
- **Primary Accent (`#7A9A85`):** Soft sage green representing restorative reflection, grounding, and healing. Used for primary focus elements, core navigation active states, and grounding affordances.
- **Secondary Accent (`#A399B2`):** Muted lilac providing thoughtful contrast for reflective milestones, mood categories, and ambient tags.
- **Tertiary Accent (`#D8C3B0`):** Almond beige used for gentle warmth, tactile dividers, and subtle highlight states.
- **Text & Hierarchy:** Primary text relies on deep graphite (`#2C2C2E`) to retain contrast without the stark harshness of pure black. Secondary and metadata text utilize warm taupe-gray (`#737278`).
- **Surfaces (`#FFFFFF`):** High-priority cards and floating sheets employ crisp white with whisper-light outlines (`#EBE6DF` or `rgba(44, 44, 46, 0.04)`) to retain spatial separation without elevated tension.

## Typography

Typography bridges editorial expression and intuitive digital utility.

- **Headlines & Reflections (`Playfair Display`):** Reserved for journal entries, reflective prompts, section titles, and quotes. The organic stroke variation adds a timeless, literary elegance that invites contemplation.
- **Interface & Content (`Plus Jakarta Sans`):** Applied to user controls, continuous long-form body text, form fields, and metadata labels. The wide geometric counters and friendly humanist terminals ensure optimal legibility while maintaining a soft demeanor.
- **Vertical Rhythm:** Line heights throughout body and editorial levels remain generous (1.5x to 1.6x) to preserve reading comfort and avoid visual compression during vulnerable, emotionally charged journaling sessions.

## Layout & Spacing

The layout model implements a deliberate, unhurried spatial hierarchy that prevents visual clutter.

### Grid & Adaptation
- **Mobile (< 768px):** Single-column fluid layout with `1.25rem` margin. Gaps between emotional blocks or journal prompts remain tight (`space-md`), keeping the visual frame unified and distraction-free.
- **Tablet (768px - 1024px):** Centered fluid single- or asymmetrical 2-column layout (max width: `720px`) with `1.5rem` outer margins.
- **Desktop (> 1024px):** Fixed-width centered reading column (max width: `840px` for reading/writing views; `1120px` for sanctuary overview) with `2.5rem` margins and `1.5rem` gutters. Wide peripheral margins create an enveloping frame of calming ivory space.

### Spacing Principles
- Never compress interactive regions. Components rely on generous internal padding (`space-lg`) to evoke comfort.
- Section-level transitions must employ larger air-gaps (`space-xl`) to demarcate shifts in emotional topics without harsh structural dividers.

## Elevation & Depth

Spatial relationships are rendered via ambient luminescence and delicate tonality rather than aggressive dropshadows.

- **Surface Tiers:** Stacking relies on slight tonal variation. The base backdrop sits at `#FAF8F5`, interactive panels rest on `#FFFFFF`, and inset prompts use `#F5F2EC`.
- **Ambient Feather Shadows:**
  - *Resting Cards:* `0 4px 20px -2px rgba(44, 44, 46, 0.03), 0 2px 6px -1px rgba(44, 44, 46, 0.02)`
  - *Floating Dialogs & Sheets:* `0 16px 40px -8px rgba(44, 44, 46, 0.06), 0 4px 12px -2px rgba(44, 44, 46, 0.03)`
- **Hairline Outlines:** All elevated containers utilize an ultra-subtle border (`1px solid #EBE6DF` or `rgba(44, 44, 46, 0.04)`) to anchor card boundaries without creating visual friction.
- **Translucent Overlays:** Modal screens and drawer backdrops use a warm blur (`rgba(250, 248, 245, 0.75)` with `backdrop-filter: blur(12px)`) to keep the user anchored to their context.

## Shapes

The design system incorporates soft, organic geometries that eliminate sharp angles, echoing natural forms like river pebbles and smooth stones.

- **Cards & Primary Containers:** Apply `rounded-lg` (1rem / 16px) or `rounded-xl` (1.5rem / 24px) based on prominence, providing an embracing, soft containment for intimate reflections.
- **Buttons, Chips, and Form Elements:** Utilize full pill radiuses (`9999px`) to reinforce tactile friendliness and encourage confident, relaxed interaction.
- **Corner Curvature:** Transitions should feel fluid; nested containers must match concentric radii (inner radius = outer radius minus padding) to preserve geometric harmony.

## Components

### Buttons
- **Primary Action:** Full pill contour with `#7A9A85` background, pure white text, and zero sharp drop shadow. On hover, transitions gently to `#6B8B76` with an ease-in-out curve of `200ms`.
- **Secondary & Ghost:** Pill shape with a transparent fill, subtle `#EBE6DF` border, and `#2C2C2E` typography. Hover brings an ultra-soft tint of `#F5F2EC`.
- **Text Buttons:** Unbordered, styled in `#7A9A85` with an understated warm hover glow. Avoid high-stress CTA idioms like urgent countdowns or bright arrows.

### Mood & Filter Chips
- Rendered in full pill shape with a base background of `#F5F2EC` and `#737278` typography.
- Selected state adopts a tonal pastel wash (e.g., `#7A9A85` background with white text for sage, or `#A399B2` background for reflective states) with a faint matching border.

### Input Fields & Secret Prompts
- Form inputs feature generous internal padding (`0.875rem 1.25rem`), a rounded corner radius of `1rem`, and a background of `#FFFFFF` atop the `#FAF8F5` canvas.
- Resting border is a whisper-thin `#EBE6DF`.
- Focus state eschews stark high-contrast rings, utilizing a smooth `0 0 0 3px rgba(122, 154, 133, 0.25)` halo paired with a `#7A9A85` hairline stroke.
- Multiline journaling textareas employ fluid height with soft, comforting placeholder text styled in italicized secondary tones.

### Selection Controls (Radio & Checkbox)
- **Radio Buttons:** Smooth circular rings with a resting stroke of `#D8C3B0`. Selected state displays an inner solid dot of `#7A9A85` cushioned by an unprinted `#FFFFFF` gap.
- **Checkboxes:** Rounded square geometry (radius `6px`) with gentle checkmark glyphs in `#FFFFFF` on a `#7A9A85` active surface.

### Cards & Sanctuary Boards
- Encapsulated within `16px` to `24px` border radius, pure `#FFFFFF` background, and feather ambient shadows.
- Inner padding ranges from `1.5rem` to `2rem`.
- Free of cluttered metadata bars or gamified badges; engagement is indicated through quiet typography and gentle timestamp labels.

### Reflection & Prompt Trays
- Ambient cards tinted in soft lavender (`#F4F2F7`) or warm almond (`#F7EFE8`) with muted borders. These modules house guiding questions, emotional check-ins, or breathing exercises, visually separating introspective guides from free-form user journals.