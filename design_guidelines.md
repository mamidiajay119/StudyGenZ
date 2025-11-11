# Educational Content Generator - Design Guidelines

## Design Approach

**Reference-Based Hybrid**: Drawing inspiration from Khan Academy (educational clarity), Notion (content organization), and Duolingo (friendly engagement), creating a student-friendly yet professional learning environment optimized for ages 11-16.

## Core Design Principles

1. **Clarity Over Decoration**: Information-dense content requires exceptional readability
2. **Friendly Professionalism**: Approachable for students, credible for parents/educators
3. **Organized Complexity**: Handle extensive content through clear hierarchy and structure
4. **Engagement Through Design**: Use color and layout to maintain student interest without distraction

## Typography

**Font Families**:
- Primary: Inter or Manrope (clean, highly readable for body text)
- Headings: Sora or Space Grotesk (friendly, modern, distinctive)
- Code/Formulas: JetBrains Mono (for numerical problems and equations)

**Hierarchy**:
- Page Titles: Bold, 2.5rem (40px), tight letter-spacing
- Section Headers: Semibold, 1.75rem (28px)
- Subsection Headers: Semibold, 1.25rem (20px)
- Body Text: Regular, 1rem (16px), leading-relaxed (line-height: 1.75)
- Labels/Metadata: Medium, 0.875rem (14px)
- Captions: Regular, 0.8125rem (13px)

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-6
- Large section breaks: mb-16 to mb-24

**Container Strategy**:
- Max width: max-w-6xl for main content
- Form sections: max-w-2xl centered
- Text-heavy study material: max-w-4xl for optimal reading

**Grid Layouts**:
- Input form: Single column on mobile, 2-column grid on desktop
- Question cards: Single column for readability
- Summary cards: 2-3 column grid on desktop
- Key terms table: Responsive table with proper overflow handling

## Component Library

### Navigation
- Fixed top navbar with logo and minimal navigation
- Progress indicator showing current section when scrolling through generated content
- Sticky section tabs when content is displayed (Overview, Study Material, Practice, Summary)

### Input Form Section
- Clean card-based form with generous padding (p-8)
- Dropdown selects with custom styling, large touch targets
- Primary CTA button: Large (h-12), full-width on mobile, auto-width on desktop
- Helpful placeholder text and optional field indicators
- Stacked vertical layout for form clarity

### Content Display Structure

**Section Cards**:
- Each major section (Topic Overview, Study Material, etc.) in distinct cards
- Generous padding (p-8), rounded corners (rounded-xl)
- Section icon + title header with subtle underline or accent
- Collapsible panels for sub-sections to manage density

**Study Material Layout**:
- Two-column layout on desktop: Main explanation (60%) + Key terms sidebar (40%)
- Single column on mobile with key terms below main content
- Concept boxes with subtle border-left accent for "Main Ideas"
- Example blocks with distinct styling (slightly inset, different treatment)
- Inline callouts for mnemonics (💡), fun facts (🎯), quick recaps (⚡)

**Practice Questions**:
- Tabbed interface for question levels (Remember, Understand, Apply, Analyze, etc.)
- Individual question cards with spacing between them
- MCQ options as full-width buttons with radio/checkbox styling
- Solution/explanation initially hidden with "Show Answer" toggle
- Clear visual distinction between question, options, and explanation states

**Key Terms Table**:
- Responsive table with alternating row shading
- Fixed header on scroll for long tables
- Three columns: Term (25%) | Definition (50%) | Example (25%)
- Search/filter functionality for extensive term lists

**Summary Cards**:
- Grid of 5 cards (2-3 columns on desktop, single column mobile)
- Icon + title + brief content
- Distinct visual treatment for each card type (Concept, Memory, Example, Revision, Fun Fact)

### Interactive Elements

**Buttons**:
- Primary: Solid treatment, semibold text, h-11 to h-12 height
- Secondary: Outline style
- Tertiary: Text-only with underline on hover
- Icon buttons for collapse/expand, export

**Question Interactions**:
- Radio buttons for MCQs styled as full option cards
- Checkbox styling for multi-select
- Input fields for fill-in-blanks with proper spacing
- "Check Answer" / "Show Explanation" buttons per question

**Export Controls**:
- Floating action button or top-right button for export
- Modal/dropdown for export format selection (PDF, Text)

### Visual Enhancements

**Section Identifiers**:
- Consistent icon set for sections (use Heroicons or Lucide)
- Subtle accent bars or backgrounds for different content types
- Visual separators between major sections

**Content Callouts**:
- Mnemonic boxes: Light background with lightbulb icon
- Fun fact boxes: Slightly playful styling with star icon
- Quick recap: Bordered box with checkmark icon
- Important notes: Alert-style with exclamation icon

**Educational Iconography**:
- Grade/level icons for question difficulty
- Subject icons (beaker for science, calculator for math, globe for social studies)
- Bloom's taxonomy level indicators

## Page Structure

### Landing/Input Page
- Clean hero section (h-[60vh]) with educational illustration/image
- Centered heading: "Generate Complete Study Modules in Seconds"
- Subheading explaining the comprehensive output
- Feature highlights in 3-column grid below hero
- Input form section immediately accessible (no excessive scrolling required)

### Generated Content Page
- Sticky header with topic name and export button
- Left sidebar navigation (desktop) showing section quick-links
- Main content area with sequential sections
- "Back to Generator" link in header
- Print-friendly layout consideration

### Images

**Hero Image**: 
- Vibrant, modern illustration showing students learning/studying with digital elements
- Should feel encouraging and aspirational, not stock-photo generic
- Overlaid text with blurred background treatment for readability
- Image source: Educational illustration from unDraw or similar, showing diverse students with books/tablets

**Section Illustrations** (optional but recommended):
- Small decorative icons for each major section type
- Abstract educational imagery for empty states
- Celebratory graphic for completion state

## Responsive Behavior

**Mobile** (< 768px):
- Single column layouts throughout
- Collapsible sections by default to manage scrolling
- Full-width form inputs
- Stacked navigation tabs
- Bottom sheet for export options

**Tablet** (768px - 1024px):
- 2-column layouts for forms and grids
- Side-by-side key terms where space allows
- Hybrid navigation (drawer + top tabs)

**Desktop** (> 1024px):
- Full multi-column layouts
- Sidebar navigation for content sections
- Wider containers for comfortable reading
- Hover states for interactive elements

## Accessibility & Readability

- High contrast ratios for all text (WCAG AA minimum)
- Focus indicators on all interactive elements
- Semantic HTML structure with proper heading hierarchy
- Readable line lengths (60-75 characters optimal)
- Keyboard navigation for all features
- Screen reader friendly labels and ARIA attributes
- Sufficient spacing between clickable elements (min 44px touch targets)

This design creates a professional, highly functional educational platform that respects students' intelligence while making complex information digestible and engaging.