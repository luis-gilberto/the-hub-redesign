# Styleframe Brand Book

## 1. BRAND OVERVIEW

**1.1 Brand Story & Mission**  
Styleframe is a Frankfurt-based design and CGI animation studio founded to blend experimentation with refined execution, serving international clients like Audi and Ray-Ban. It originated from a passion for visual storytelling that drives meaningful impact.  
Mission: Deliver precise, craft-driven visuals that resonate and elevate brands.  
Vision: Lead in CGI innovation, fostering creativity with clarity for global creative professionals.

**1.2 Core Values**  
- **Precision**: Every detail is meticulously crafted for visual accuracy and impact.  
- **Clarity**: Communication through clean, purposeful design without excess.  
- **Craftsmanship**: High-quality execution balancing innovation and refinement.  
- **Creativity**: Experimental approaches that inspire and push boundaries.  
- **Impact**: Designs that create meaningful, resonant experiences for audiences.

**1.3 Brand Positioning**  
Target audience: Business professionals and creatives in design, marketing, and tech seeking high-end CGI solutions.  
Unique value proposition: Award-winning studio delivering visually precise animations that blend artistry with commercial purpose.  
Brand personality traits: Professional, innovative, precise, collaborative, visionary.

## 2. VISUAL IDENTITY

**2.1 Logo Usage**  
Primary logo: Custom "Styleframe" wordmark with animated frame elements (SVG via Webflow CMS, dynamic AVIF backgrounds for loader/footer). Use full color on light backgrounds.  
Variations: Monochrome (black on white), reversed (white on dark), icon-only (frame motif for favicon, 32x32px).  
Minimum size: Desktop 120px width, mobile 80px.  
Clear space: Equivalent to logo height around all sides.  
Placement: Top-left navbar, footer center, loader overlay.  
Incorrect usage: Stretching, recoloring outside palette, overcrowding.

**2.2 Color System**  
Primary: hsl(19, 100%, 50%) (vibrant orange for accents/links).  
Secondary/Accent: hsl(19, 100%, 50%) (same as primary for emphasis).  
Semantic: Success hsl(120, 100%, 40%) (inferred green for positives), Error hsl(0, 100%, 40%) (red), Info hsl(210, 100%, 50%) (blue), Warning hsl(45, 100%, 50%) (yellow).  
Neutral/Grayscale: hsl(0, 0%, 0%) (text primary), hsl(0, 0%, 90%) (background), hsl(0, 0%, 80%) (borders), hsl(0, 0%, 20%) (secondary text).  
Background: Light mode hsl(0, 0%, 90%); no dark mode.  
Hierarchy: 60% neutrals, 30% primary, 10% accents. Proportions: Use orange sparingly for CTAs.  
Accessibility: All contrasts meet WCAG AA (e.g., black text on light bg: 21:1 ratio).

**2.3 Typography**  
Primary typeface: "Universal Sans Display" (via web font; fallback sans-serif).  
Secondary: "Times New Roman" for body fallback.  
Font hierarchy (CSS):  
- H1: 32px, weight 450, line-height 1.2, letter-spacing 0 (Universal Sans Display 450).  
- H2: 24px, weight 450, line-height 1.3, letter-spacing 0.  
- Body: 16px, weight 350, line-height 1.5, letter-spacing 0 (Universal Sans Display 350).  
- UI labels/captions: 14px, weight 350, line-height 1.4.  
Responsive scale: Desktop >1024px (as above), Tablet 768-1024px (scale 0.9), Mobile <768px (scale 0.8, h1 24px).  
Web font loading: Preload primary; fallback to system sans-serif.

**2.4 Iconography**  
Style: Minimal line icons (outline, no fill; custom cursors and arrows).  
Sizes: 16px (UI), 24px (nav/actions), 32px (status).  
Library: Custom set (Webflow embeds: arrows, play buttons, drags); no external like Font Awesome.  
Usage: Navigation (hamburger lines), actions (right arrows for links), status (video play/loader icons). Avoid overuse; integrate with typography.

**2.5 Imagery & Media**  
Photography style: High-end CGI renders, abstract visuals with depth (e.g., 3D project stacks); treatment: Subtle shadows, AVIF compression.  
Aspect ratios: Hero 16:9, cards 4:3, carousels variable.  
Formats: AVIF primary (optimized), fallback JPG/PNG; compress to <100KB.  
Video: 16:9 aspect, no autoplay (user-initiated via cursor); MP4, poster images.  
Placeholder/loading: Skeleton loaders or animated logo; use grayscale previews.

**2.6 Spacing & Grid System**  
Base unit: 2rem (32px scale from JSON base 2).  
Spacing scale: 2rem (8px equiv.), 4rem, 6rem, 8rem, 10rem, 12rem, 16rem (multiples for gaps like gap-40, gap-80).  
Grid: 12-column (Webflow), container max-width 1200px, gutters 2rem.  
Responsive breakpoints: Mobile <768px (stack columns, reduce spacing 50%), Tablet 768-1024px (2-col), Desktop >1024px (full grid).

## 3. UI COMPONENTS

**3.1 Navigation Components**  
Header/navbar: Fixed top, black bg on scroll; desktop horizontal links (Index, Research, Studio, Contact), mobile hamburger (lines animate to X).  
Nav styles: Primary (desktop inline), secondary (mobile slide-in). No breadcrumbs.  
Footer: Multi-column (copyright, social, legal, nav links) with animated logo.

**3.2 Buttons & CTAs**  
Primary: Black bg hsl(0,0%,0%), white text, 0px radius, no shadow; hover: opacity 0.8.  
Secondary: Transparent, orange border/text; tertiary: Text-only links (orange underline on hover).  
States: Default solid, hover scale 1.05 (200ms ease), active pressed 0.95, disabled grayed hsl(0,0%,50%), loading spinner.  
Sizes: Medium default (padding 1rem), large for CTAs (1.5rem).  
Icon buttons: Right-arrow for links; groups for social.  
Links: Orange text, hover underline; 0px radius borders.

**3.3 Form Elements**  
Text inputs: Border hsl(0,0%,80%), 0px radius, focus orange outline.  
Selects: Dropdowns match input style.  
Checkboxes/radios: Custom (Webflow w-checkbox), toggles for cookies.  
Validation: Error red border/text, success green.  
Labels: Above inputs, 14px bold; placeholders gray; helper text below.  
File uploads: Button-style with drag text.

**3.4 Feedback Components**  
Alerts: Cookie banner (bottom, semi-transparent); types: Info (default).  
Toasts: None prominent; use modals for prefs.  
Modals: Cookie preferences overlay, close X.  
Loading: Spinner in video/cursor, skeleton for carousels, logo anim (0-100% height).  
Tooltips/popovers: None; use cursor hints (e.g., "Drag").  
Empty states: "No projects" with icon (inferred).

**3.5 Content Components**  
Cards: Project cards (full-bleed images, title overlay, 3D rotate); hover reveal title.  
Tables: None in HTML.  
Lists: Unordered for carousels (clients/awards).  
Badges/tags: None.  
Avatars: None.  
Accordions: None.  
Tabs: None; use carousels for scrolling lists.

## 4. INTERACTION & BEHAVIOR

**4.1 Interactive States**  
Hover: Scale 1.05, opacity 0.8 for buttons/links; cursor changes (custom crosshair for links, drag icon).  
Focus: Orange outline 2px for keyboard nav (a11y).  
Active: Quick press (scale 0.98, 100ms).  
Disabled: Opacity 0.5, no pointer.  
Loading: Transform animations (e.g., loader width 1904%, video bar progress).

**4.2 Animations & Transitions**  
Timing: 200-300ms for hovers/transitions (e.g., navbar slide).  
Easing: ease-in-out (cubic-bezier(0.4, 0, 0.2, 1)).  
Micro-interactions: Word slide-up on scroll (translateY 100% to 0), 3D project rotate (72deg X, 36deg Z).  
Page: Smooth scroll to sections; loader fade-out.  
Principles: Use for engagement (carousels auto-scroll -5.5%), avoid excess (no motion on mobile); prioritize performance (will-change: transform).
