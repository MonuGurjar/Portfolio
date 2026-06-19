---
name: Cyber Sentinel
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#b9ccb2'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#84967e'
  outline-variant: '#3b4b37'
  surface-tint: '#00e639'
  primary: '#ebffe2'
  on-primary: '#003907'
  primary-container: '#00ff41'
  on-primary-container: '#007117'
  inverse-primary: '#006e16'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#fff8f7'
  on-tertiary: '#67001d'
  tertiary-container: '#ffd2d4'
  on-tertiary-container: '#c2003f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#72ff70'
  primary-fixed-dim: '#00e639'
  on-primary-fixed: '#002203'
  on-primary-fixed-variant: '#00530e'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#ffdadb'
  tertiary-fixed-dim: '#ffb2b8'
  on-tertiary-fixed: '#40000f'
  on-tertiary-fixed-variant: '#91002d'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-lg:
    fontFamily: JetBrains Mono
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  gutter: 24px
  margin: 32px
  container-max: 1440px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The brand personality is high-stakes, technical, and underground. It targets a developer and security-conscious audience who value precision and digital craftsmanship. The UI should evoke the feeling of a secure terminal or a high-end hacking environment—cold, efficient, yet visually striking.

The design system adopts a **Modern Brutalist / Terminal** hybrid style. It uses high-contrast interfaces, "windowed" containers with title bars, and digital artifacts like scanlines and grid patterns to establish a futuristic, low-level system aesthetic. The emotional response should be one of "command and control," where the user feels they are interacting with the source code of the portfolio itself.

## Colors

This design system uses a high-contrast dark palette to simulate a phosphor-screen environment.

- **Primary (#00FF41):** "Matrix Green" used for primary actions, success states, and terminal-style output text. It should feel radioactive and energetic.
- **Secondary (#00F0FF):** "Electric Cyan" used for links, informational callouts, and secondary technical data.
- **Tertiary (#FF0055):** A "Warning Red" used sparingly for critical errors, system alerts, or "destructive" actions to provide a visual break from the green/cyan dominance.
- **Neutral (#0D0D0D / #1A1A1A):** The core background is deep obsidian (#0D0D0D). Elevated "windows" or containers use a slightly lighter grey (#1A1A1A) to provide depth without losing the dark-mode immersion.

## Typography

The typography strategy emphasizes the "code-first" nature of the product. 

- **Headers & Labels:** Use **JetBrains Mono**. It provides a technical, monospaced rhythm that looks like a terminal header. Large headlines should use a slight text-shadow of the primary color at low opacity to simulate CRT glow.
- **Body Text:** Use **Geist**. Its clean, geometric sans-serif shapes ensure long-form readability and provide a modern contrast to the rigid monospace headers.
- **Labels:** Use uppercase JetBrains Mono for system status, breadcrumbs, and metadata to reinforce the machine-readable aesthetic.

## Layout & Spacing

The layout uses a **collage-style windowed system** rather than a traditional fluid column grid. 

- **Windows:** Content is housed in containers that mimic OS windows, with varying sizes (1x1, 2x1, 2x2 aspect ratios) to create a "command center" dashboard feel.
- **Grid Alignment:** All elements must align to a 4px base unit. 
- **Margins:** 32px safe areas on desktop, reduced to 16px on mobile.
- **Responsive Behavior:** On desktop, windows can overlap slightly or be staggered. On mobile, windows stack vertically with a consistent 24px gutter.
- **Scanlines:** A global overlay of subtle, horizontal transparent lines (2px height) should be applied to the background to simulate a terminal monitor.

## Elevation & Depth

Visual hierarchy is achieved through **Glowing Borders** and **Tonal Layering** rather than traditional shadows.

- **The Ground:** Deepest black (#0D0D0D) with a subtle grid pattern.
- **The Windows:** Surface containers (#1A1A1A) with 1px solid borders using the Primary or Secondary color.
- **Glow Effects:** Active or focused elements use a `box-shadow` that mimics a neon glow (e.g., `0 0 10px rgba(0, 255, 65, 0.4)`).
- **Glassmorphism:** Use very high-blur (20px+) backdrops for floating modals or context menus to simulate a "heads-up display" (HUD) overlaying the system.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Every UI element—buttons, cards, input fields—must have 90-degree corners to maintain the brutalist, technical aesthetic. The only exception is for specific status icons or circular profile avatars, though even these are preferred to be framed in square containers. Use "clipped corners" (45-degree angled cuts) on large cards or buttons to enhance the futuristic military-tech feel.

## Components

- **Terminal Windows:** Containers must include a top "title bar" with a label (e.g., `DIR /ROOT/PROJECTS`) and three decorative "window control" dots on the right.
- **Buttons:** Solid primary color backgrounds with black text for "Primary" actions. "Ghost" buttons with 1px primary borders and no fill for "Secondary" actions. On hover, the border should "pulse."
- **Input Fields:** 1px borders with a blinking underscore cursor `_` at the end of the placeholder text.
- **Chips / Tags:** Small, monospaced text blocks with a primary color outline and a very subtle green background tint (5% opacity).
- **Progress Bars:** Blocky, segmented bars (e.g., `[||||||||----]`) instead of smooth transitions, reinforcing the digital look.
- **Glitch Effect:** Apply a subtle CSS "glitch" animation (rapid horizontal shifting) to headers or primary buttons on hover to signify a "system breach" aesthetic.