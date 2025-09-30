# Design Guidelines: Excel Analytics Platform

## Design Approach
**Selected System:** Material Design 3 with Carbon Design influences for data-heavy components  
**Justification:** This is a utility-focused analytics platform requiring clarity, efficiency, and robust data visualization. Material Design provides excellent component patterns while Carbon Design's data table and dashboard conventions enhance the analytics experience.

**Key Design Principles:**
- Clarity over decoration - data is the hero
- Purposeful use of depth and elevation for hierarchy
- Consistent interaction patterns across all workflows
- Professional aesthetic that builds trust with enterprise users

## Color Palette

**Light Mode:**
- Primary: 219 91% 48% (Deep blue for actions, CTAs)
- Primary Variant: 219 88% 38% (Darker blue for hover states)
- Surface: 0 0% 100% (White backgrounds)
- Surface Variant: 220 16% 96% (Light gray for cards, containers)
- On Surface: 220 13% 18% (Dark text)
- Success: 142 71% 45% (Chart success states, upload confirmations)
- Error: 0 84% 60% (Validation errors)
- Border: 220 13% 91% (Subtle dividers)

**Dark Mode:**
- Primary: 219 91% 65% (Lighter blue for contrast)
- Surface: 220 13% 10% (Dark background)
- Surface Variant: 220 11% 15% (Elevated cards)
- On Surface: 220 9% 92% (Light text)
- Border: 220 11% 20% (Dark mode dividers)

## Typography
**Font Family:** Inter (Google Fonts) for UI, JetBrains Mono for data/code snippets  

**Scale:**
- Hero: text-5xl font-bold (Landing hero)
- H1: text-4xl font-semibold (Page titles)
- H2: text-2xl font-semibold (Section headers)
- H3: text-xl font-medium (Card titles, subsections)
- Body: text-base (Primary content)
- Small: text-sm (Secondary info, labels)
- Caption: text-xs (Metadata, timestamps)

## Layout System
**Spacing Units:** Consistent use of 4, 8, 16, 24, 32 (p-1, p-2, p-4, p-6, p-8)  
**Container Width:** max-w-7xl for dashboards, max-w-4xl for forms  
**Grid System:** 12-column grid (grid-cols-12) for dashboard layouts, flexible columns for chart displays

## Component Library

### Navigation
- **Top Navigation Bar:** Fixed header (h-16) with logo left, user menu right, subtle shadow
- **Sidebar (Dashboard):** w-64 collapsible sidebar for main navigation, icons + labels
- **Admin Panel Nav:** Secondary tab navigation below header for admin sections

### Data Components
- **File Upload Zone:** Dashed border container (border-2 border-dashed) with drag-drop, min-h-48, centered icon and text
- **Data Table:** Striped rows, sticky header, sortable columns, row hover states with bg-surface-variant
- **Chart Cards:** Elevated containers (shadow-md) with p-6, rounded-lg, title bar with download/settings icons
- **Axis Selector:** Dropdown menus with search, positioned above chart area, clearly labeled X/Y

### Forms & Inputs
- **Input Fields:** h-12 with rounded-md borders, focus:ring-2 ring-primary, consistent padding px-4
- **Buttons Primary:** bg-primary text-white px-6 py-3 rounded-md, hover lift effect
- **Buttons Secondary:** border-2 border-primary text-primary, same padding
- **File Upload Button:** Outlined style with upload icon, positioned in upload zone

### Dashboard Elements
- **Stat Cards:** 3-column grid (grid-cols-3 gap-6) showing total uploads, charts generated, storage used
- **History List:** Card-based list with thumbnail preview, file name, date, action buttons aligned right
- **Quick Actions:** Floating action button (FAB) bottom-right for rapid upload, size-16 rounded-full

### Charts & Visualization
- **2D Charts:** Full-width containers with aspect ratio preservation, legend positioned top-right
- **3D Charts:** Centered canvas with controls overlay, minimum height h-96
- **Chart Toolbar:** Horizontal toolbar above chart with download (PNG/PDF), settings, fullscreen icons

### Admin Panel
- **User Table:** Full-width data table with pagination, search bar, bulk actions
- **Stats Dashboard:** 4-column metrics grid at top, followed by user activity chart
- **Action Modals:** Centered modal dialogs (max-w-2xl) for edit/delete confirmations

## Responsive Breakpoints
- Mobile: Single column, collapsible sidebar to hamburger menu
- Tablet (md:): 2-column grids, expanded sidebar
- Desktop (lg:): Full 3-4 column layouts, persistent sidebar

## Images
**Landing Page Hero:** Full-width hero section (h-screen lg:h-[600px]) with gradient overlay (primary to primary-variant), featuring mockup of dashboard interface with charts. Image shows clean analytics workspace with multiple chart types visible.

**Dashboard Empty State:** Illustration of Excel file with upward arrow, placeholder when no files uploaded, size approximately w-64 centered in upload zone.

**Chart Thumbnails:** Small preview images (w-20 h-20) in history list showing miniature versions of generated charts.

## Animations
**Minimal Use Only:**
- Upload progress bar (smooth fill animation)
- Chart rendering (fade-in once data loads)
- Button hover lift (subtle transform translate-y)
- Sidebar collapse/expand (smooth width transition)

**No scroll animations, parallax, or decorative motion**

## Page-Specific Layouts

### Landing Page (5 sections)
1. Hero with mockup image, headline, CTA button
2. Features grid (3 columns: Upload, Analyze, Download)
3. Chart showcase with 2D/3D examples
4. Trust indicators (security, AI-powered, enterprise-ready)
5. Footer with quick links, social proof

### User Dashboard
- Top stat cards (3 metrics)
- Recent uploads table with thumbnails
- Quick upload FAB
- Sidebar navigation persistent

### Analysis Workspace
- Full-screen layout: sidebar left, chart center, controls right panel
- Axis selectors above chart
- Download toolbar below chart
- Data preview table at bottom

### Admin Panel
- Horizontal tabs (Users, Files, Settings)
- Metrics dashboard at top
- Management table below
- Bulk action toolbar when items selected