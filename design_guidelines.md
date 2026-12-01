# Design Guidelines: Italy Rent vs. Buy Calculator

## Design Approach

**Selected Approach:** Design System with Financial Tool References

**Primary Inspiration:** NYT Rent vs. Buy Calculator, Stripe Dashboard, Linear's data clarity

**Key Principles:**
- Trust and credibility through clean, professional design
- Instant visual feedback for all interactions
- Clear hierarchy between inputs, calculations, and results
- Scannable information architecture for complex financial data

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (white cards)
- Primary: 215 85% 45% (trustworthy blue)
- Success: 142 76% 36% (green for savings)
- Danger: 0 84% 60% (red for costs)
- Text Primary: 220 13% 13%
- Text Secondary: 220 9% 46%
- Border: 220 13% 91%

**Dark Mode:**
- Background: 222 47% 11%
- Surface: 217 33% 17%
- Primary: 213 94% 68%
- Success: 142 76% 56%
- Danger: 0 84% 70%
- Text Primary: 210 40% 98%
- Text Secondary: 215 20% 65%
- Border: 217 33% 25%

### B. Typography

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - body text, inputs, labels
- Display: 'Inter' with tighter tracking - headlines, KPI banner
- Monospace: 'JetBrains Mono' - currency values, calculations

**Hierarchy:**
- KPI Banner: text-4xl font-bold tracking-tight
- Section Headers: text-xl font-semibold
- Input Labels: text-sm font-medium
- Body Text: text-base
- Helper Text: text-xs text-muted
- Large Numbers: text-3xl font-bold font-mono

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 (within cards)
- Standard spacing: p-4, gap-4 (between elements)
- Section spacing: p-6, gap-6 (major sections)
- Page margins: p-8, gap-8 (outer containers)

**Grid Structure:**
- Max width: max-w-7xl mx-auto
- Two-column layout on desktop: Calculator inputs (left 60%) | Summary/Breakdown (right 40%)
- Single column on mobile with sticky KPI banner

### D. Component Library

**KPI Banner (Sticky Header):**
- Full-width gradient background (primary to primary-darker)
- Large, bold comparison text centered
- Real-time animation on value changes (smooth number transitions)
- Shadow: shadow-lg for elevation
- Height: py-6 on mobile, py-8 on desktop

**Input Sections:**
- Grouped in cards with rounded-xl borders
- Section titles with info icon tooltips
- Each input group: label (top) + slider (middle) + numeric input (right-aligned)
- Sliders: Custom styled with primary color, large thumb (h-5 w-5)
- Toggle switches: For "Prima Casa" benefits, IMU exemption

**Slider Styling:**
- Track: h-2 rounded-full bg-muted
- Fill: bg-primary with transition
- Thumb: Large (20px), white with shadow-md
- Active state: scale-110 transform

**Breakdown View:**
- Tabbed interface: "Year-by-Year" | "Summary" | "Assumptions"
- Data table with alternating row backgrounds
- Currency values right-aligned in monospace
- Color-coded positive/negative values
- Sticky table headers on scroll

**Input Cards:**
- Background: surface color
- Border: 1px border-color
- Padding: p-6
- Rounded: rounded-xl
- Shadow: shadow-sm on hover: shadow-md transition

**Buttons:**
- Primary: bg-primary text-white px-6 py-3 rounded-lg font-medium
- Secondary: border-2 border-primary text-primary px-6 py-3 rounded-lg
- Icon buttons: p-2 rounded-md hover:bg-muted

**Info Tooltips:**
- Small info icon (i) next to labels
- Popover with max-w-sm
- White background, shadow-xl, rounded-lg, p-4
- Text: text-sm leading-relaxed

**Number Inputs:**
- Integrated with sliders
- Border: focus:ring-2 focus:ring-primary
- Padding: px-4 py-2
- Width: w-32 for currency, w-24 for percentages
- Monospace font for numbers

### E. Visual Enhancements

**Animations:** Minimal, purposeful only
- Number transitions: CountUp animation for KPI changes (0.5s duration)
- Slider thumb: smooth transition on drag
- Card hover: subtle shadow increase (transition-shadow duration-200)
- Tab switching: fade in/out (transition-opacity)

**Data Visualization:**
- Simple bar chart comparing total costs (Buying vs Renting)
- Two horizontal bars, full width
- Color: success for lower cost, muted for higher
- Inline labels showing € amounts

**Status Indicators:**
- Green checkmark for "Prima Casa" active
- Small badges for tax benefits applied
- Warning icons for assumptions that deviate from defaults

### F. Responsive Behavior

**Desktop (lg: 1024px+):**
- Two-column layout
- KPI banner spans full width
- Inputs left, breakdown right
- Side-by-side scenario comparison

**Tablet (md: 768px):**
- Single column
- Breakdown below inputs
- KPI banner sticky at top

**Mobile (<768px):**
- Full single column
- Larger touch targets for sliders (min 48px height)
- Collapsible input sections (accordion style)
- Fixed KPI banner at top (smaller text)

## Special Considerations

**Currency Formatting:**
- Always use € symbol
- Thousands separator: . (European format: 250.000 €)
- Decimals: , (European format: 1.234,56 €)
- Large numbers: abbreviated (€250K, €1.2M)

**Accessibility:**
- All sliders have keyboard support (arrow keys)
- Tooltips accessible via focus and click
- ARIA labels for all inputs
- High contrast maintained in both modes
- Focus indicators: 2px ring in primary color

**Trust Elements:**
- Disclaimer text in footer: text-xs text-muted
- "Last updated" timestamp for assumptions
- Link to methodology/formula explanation
- Italian flag subtle accent in header

**Italian Context:**
- Labels in English with Italian terms in parentheses (e.g., "Notary Fees (Notaio)")
- Info tooltips explain Italian-specific rules
- Regional variation notice for IMU rates

This design creates a professional, trustworthy financial calculator with clear visual hierarchy, instant feedback, and comprehensive data presentation optimized for Italian real estate decisions.