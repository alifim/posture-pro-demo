# PosturePro Design Guidelines

## Design Approach
**Reference-Based Approach**: Cyberpunk Fitness Aesthetic
- Inspired by fitness tech apps like Strava, Whoop, and Nike Training Club, combined with cyberpunk gaming UI elements
- Dark, high-contrast interface with neon accent lighting
- Technical, data-driven aesthetic that feels powerful and precise

## Core Design Principles
1. **Cyberpunk Fitness Identity**: Futuristic, technical interface with fitness-focused functionality
2. **Data Visualization First**: Prominent display of scores, metrics, and analysis results
3. **Clean Upload Flow**: Friction-free image upload with clear visual feedback
4. **Trust Through Clarity**: Transparent AI analysis with actionable feedback

## Typography
- **Primary Font**: Inter or Space Grotesk (Google Fonts) - clean, modern, technical
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)
- **Hierarchy**:
  - Hero/Headers: text-4xl to text-6xl, font-bold
  - Subheadings: text-xl to text-2xl, font-semibold
  - Body Text: text-base, font-regular
  - Captions/Labels: text-sm, font-medium
  - Score Display: text-7xl to text-8xl, font-bold (oversized)

## Layout System
- **Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 24 (p-4, m-8, gap-6, etc.)
- **Container**: max-w-7xl for main content areas
- **Grid System**: Two-column results layout (grid-cols-1 md:grid-cols-2)
- **Card Padding**: p-6 for standard cards, p-8 for hero sections

## Color Strategy (Structure Only)
- **Background Layers**: Pure black base, dark grey panels for elevated surfaces
- **Accent System**: Neon green for primary actions, interactive elements, and high scores
- **Feedback Colors**: Red tones for low scores/errors, green spectrum for good scores (gradient from red→yellow→green)
- **Borders**: Subtle glows and border treatments with accent colors

## Component Library

### Navigation
- **Navbar**: Sticky header with logo (left), API key settings button (right)
- Minimal, semi-transparent background with subtle border-bottom
- Height: h-16

### Hero Section
- **Layout**: Full-width centered content
- **Elements**: 
  - Large headline (text-5xl md:text-6xl)
  - Subtitle explanation text (text-xl)
  - Primary CTA: "Upload Photo" button (large, prominent)
  - Secondary CTA: "Try Demo" button (outlined style)
- **Image**: Use a dramatic fitness/workout image with dark overlay as background (person mid-exercise, high contrast)
- Padding: py-20 md:py-32

### API Key Modal
- **Layout**: Centered overlay with backdrop blur
- **Card Style**: Elevated panel with border glow
- **Elements**: Input field, save button, close icon
- Width: max-w-md

### Image Uploader
- **Drag Zone**: Large dashed border area (min-h-96)
- **States**: Default, drag-over (border glow animation), uploaded (preview mode)
- **Icon**: Upload cloud icon (large, centered)
- **Text**: Clear instruction "Drag & drop your workout photo" with file size limits

### Analysis Loading State
- **Layout**: Full-screen or full-section overlay
- **Elements**: Animated progress bar or skeleton loaders
- **Text**: "Analyzing your form..." with percentage counter

### Results Dashboard (Two-Column)
**Left Column**:
- Uploaded image display
- Contain within rounded border frame
- Subtle shadow/glow effect

**Right Column - Analysis Panel**:
- **Score Card** (top):
  - Circular progress ring (large, 200-300px diameter)
  - Score number centered (text-7xl)
  - Color-coded based on score (red <4, yellow 4-6, green 7+)
  - "Form Score" label below
  
- **Exercise Name**: Prominent display (text-2xl, font-semibold)

- **Good Points Section**:
  - Green checkmark icons
  - List of positive findings
  - Each point in its own subtle card (p-4)

- **Bad Points / Corrections Section**:
  - Red warning icons
  - List of form mistakes
  - Each point in recommendation card format (p-4)
  - Include specific correction text

- **Summary Card** (bottom):
  - Overall correction summary
  - Bordered panel with emphasis

### Recommendation Cards
- **Structure**: Compact cards with icon + text
- **Layout**: Flex with gap-3, items aligned start
- **Icon**: Left-aligned, fixed size (w-5 h-5)
- **Padding**: p-4
- **Border**: Subtle with accent glow on hover

### Buttons
- **Primary**: Large (px-8 py-4), rounded-lg, neon green accent
- **Secondary**: Outlined style with border, transparent background
- **Icon Buttons**: Square (w-10 h-10), rounded, minimal
- **Hover States**: Glow effect, slight scale transform

## Images
- **Hero Background**: Dark, moody fitness photo - athlete mid-exercise (deadlift, squat, or running pose), high contrast with dramatic lighting. Apply dark overlay (opacity-70) to ensure text readability
- **Demo Placeholder**: Generic workout form photo (side plank, push-up, or squat form)
- **Placement**: Hero section full-width background, Demo image in left column of results view

## Animations
**Minimal, purposeful animations only**:
- Upload zone: Subtle border pulse on drag-over
- Score circle: Animated fill on load (1-2s duration)
- Loading state: Progress bar or dots animation
- Hover states: Gentle glow effects (transition-all duration-300)

## Accessibility
- High contrast ratios between text and backgrounds (critical for dark theme)
- Clear focus states with visible outlines
- ARIA labels for icon-only buttons
- Alt text for all images
- Keyboard navigation support for upload and modal interactions

## Special Treatments
- **Neon Glow Effects**: box-shadow with accent color for interactive elements
- **Card Elevation**: Layered backgrounds (black base → dark grey cards)
- **Technical Details**: Monospace font for API key input, subtle grid patterns in backgrounds
- **Progress Indicators**: Circular, not linear, to emphasize fitness/performance theme