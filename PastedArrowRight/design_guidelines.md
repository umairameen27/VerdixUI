# Verdix Homepage Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern legal tech platforms (LegalZoom, Rocket Lawyer) combined with clean SaaS aesthetics (Stripe, Linear). The design emphasizes trust, professionalism, and accessibility while maintaining approachability for stressed families navigating court systems.

**Core Principle**: Balance legal credibility with emotional support - parents need to feel both confident and cared for.

## Typography System

**Font Families**:
- Primary: Inter (via Google Fonts) - Clean, professional, excellent readability
- Headings: Inter Bold/Semibold
- Body: Inter Regular/Medium

**Hierarchy**:
- Hero H1: text-5xl lg:text-6xl, font-bold, tight leading (leading-tight)
- Section H2: text-3xl lg:text-4xl, font-bold
- Card/Feature H3: text-xl, font-semibold
- Body: text-lg for primary content, text-base for supporting text
- Small print: text-sm for disclaimers, labels

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6, p-8
- Section vertical spacing: py-16, py-20, py-24, py-32
- Gap between elements: gap-4, gap-6, gap-8, gap-12

**Container Strategy**:
- max-w-7xl for primary content sections
- max-w-4xl for centered text-heavy content
- Full-width for stats/social proof bars

**Grid Patterns**:
- Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Testimonials: grid-cols-1 md:grid-cols-3
- Case types: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

## Component Library

### Navigation
- Sticky header with border-bottom separator
- Logo height: h-8
- Clean horizontal menu with hover states
- Primary CTA button in nav (blue-600 background)
- Mobile: hamburger menu (responsive collapse)

### Hero Section
- Two-column grid (lg:grid-cols-2) with content left, visual right
- Gradient background: from-blue-50 via-white to-slate-50
- Badge component with icon (rounded-full, bg-blue-100)
- Dual CTA buttons (primary + secondary outlined)
- Trust indicators below CTAs (checkmarks, star ratings)
- Interactive card on right showing 3-step process
- Floating trust badge (absolute positioned, shadow-lg)

### Feature Cards
- White background with subtle border (border-slate-200)
- Rounded corners: rounded-xl
- Icon placement: top of card, blue-600 or in circle
- Hover state: subtle shadow increase (hover:shadow-lg)
- Padding: p-6 or p-8

### Stats Section
- Full-width bar with contrasting background (bg-blue-600)
- White text for statistics
- 4-column grid on desktop, 2-column on mobile
- Large numbers (text-3xl lg:text-4xl, font-bold)
- Descriptive labels below (text-sm)

### Testimonial Cards
- White cards with rounded-xl borders
- Quote icon or star rating at top
- Name, location, case type metadata
- Border-left accent strip in brand blue
- Generous padding for readability

### FAQ Section
- Accordion-style collapsible items
- Clean dividers between questions
- ChevronDown/ChevronRight icons for expand state
- Question text: font-semibold, text-slate-900
- Answer text: text-slate-600, leading-relaxed
- Subtle background on hover (hover:bg-slate-50)

### Call-to-Action Elements
- Primary buttons: bg-blue-600, rounded-lg, font-semibold, shadow
- Hover: bg-blue-700 with smooth transition
- Icons paired with CTAs (ArrowRight for forward actions)
- Large click targets: px-8 py-4 for primary CTAs

### Case Types Grid
- Card-based layout with hover effects
- Icon or illustration for each case type
- Title + brief description
- Subtle ChevronRight indicating clickability
- Border on hover for interaction feedback

## Images

**Hero Section**:
- Include a professional illustration or photo showing a parent with paperwork or courtroom setting
- Style: Clean, modern, slightly illustrative (not stock photo)
- Placement: Right side of hero section within the white card showcase
- Alternative: Abstract legal/family-focused geometric illustration

**Trust Indicators**:
- Star rating graphics (filled stars in yellow-400)
- Optional: Partner logos or court seal icons if applicable

**No images needed for**: Features section (use Lucide icons), Stats section, FAQ section

## Accessibility & Polish

- Focus states: ring-2 ring-blue-500 for keyboard navigation
- Semantic HTML structure (nav, section, article elements)
- ARIA labels for interactive elements
- Sufficient contrast ratios (blue-600 on white, white on blue-600)
- Form inputs (if added later): border-2, rounded-lg, clear focus states
- Responsive breakpoints: sm:, md:, lg: for mobile-first approach

## Visual Refinements

- Subtle shadows on cards: shadow-lg for elevated elements
- Gradient backgrounds used sparingly for depth
- Border radius consistency: rounded-lg for buttons, rounded-xl for cards, rounded-2xl for major containers
- Icon size consistency: size={20} for inline icons, size={24} for feature icons
- Transition animations: transition-colors, transition-shadow on interactive elements (keep subtle)

**Critical Design Note**: This is a trust-building landing page for stressed families. Every element should reduce anxiety and build confidence through clear information hierarchy, generous whitespace, and professional polish.