# FreshSaver - Design System Documentation

## Color Palette

### Primary Colors
- **Primary Green**: `#2D8659` - Main brand color, used for CTAs and important UI elements
- **Light Green**: `#E8F5E9` - Secondary backgrounds, success states
- **Dark Green**: `#1A5C3A` - Text on light backgrounds

### Accent Colors
- **Warm Orange**: `#D97133` - Discount badges, attention-grabbing elements
- **Light Orange**: `#FFF4E6` - Accent backgrounds

### Neutral Colors
- **Background**: `#FDFDF9` - Main app background
- **Card Background**: `#FFFFFF` - Card and elevated surfaces
- **Foreground**: `#1A2B1F` - Primary text color
- **Muted**: `#F1F4F2` - Subtle backgrounds
- **Muted Foreground**: `#5F7268` - Secondary text

### Utility Colors
- **Success**: `#2D8659` - Positive actions
- **Warning**: `#FF9800` - Limited stock, warnings
- **Destructive**: `#D32F2F` - Errors, delete actions

## Typography

- **Headings**: Medium weight (500)
- **Body**: Normal weight (400)
- **Base Font Size**: 16px
- **Font Stack**: System fonts for optimal performance

## Component Library

### Buttons
- Primary: Green background with white text
- Secondary: Light green background
- Outline: Border with transparent background
- Ghost: No background, hover effect

### Badges
- Status badges: Available (green), Limited (orange), Sold Out (gray)
- Discount badges: Orange background with white text
- Verified badges: Green with checkmark

### Cards
- Border radius: 0.75rem (12px)
- Border: Light border with subtle shadow on hover
- Padding: Consistent spacing using Tailwind's spacing scale

### Icons
- Icon Library: Lucide React
- Sizes: 16px (small), 20px (default), 24px (large)

## Layout Structure

### Mobile (< 768px)
- Single column layout
- Bottom navigation bar (fixed)
- Full-width cards
- Collapsible filters

### Desktop (≥ 768px)
- Multi-column grid layouts
- Top navigation bar
- Sidebar navigation for business/admin
- Side-by-side content display

## Navigation

### Customer Navigation
- Home
- Map
- Orders
- Profile

### Business Navigation
- Dashboard
- Manage Listings
- Add Listing

### Admin Navigation
- Dashboard
- Users
- Businesses
- Listings

## Key Features Implemented

### Customer Features
✅ Landing page with hero section
✅ Location-based search and filters
✅ Browse deals (grid and list view)
✅ Map view with interactive markers
✅ Food deal cards with all metadata
✅ Detailed product pages
✅ Reserve/checkout flow
✅ Order history and tracking
✅ User profile with impact stats
✅ Favorites system
✅ Rating display

### Business Features
✅ Business dashboard with analytics
✅ Sales and revenue charts
✅ Add new listing form
✅ Manage active listings
✅ Stock tracking
✅ Waste reduction metrics

### Admin Features
✅ Platform analytics dashboard
✅ User management
✅ Business approval system
✅ Listing monitoring
✅ Growth charts and metrics

## Design Principles

1. **Eco-Conscious**: Green color palette reinforces environmental mission
2. **Clarity**: Clear pricing, discounts, and availability information
3. **Trust**: Verified badges, ratings, and reviews build confidence
4. **Urgency**: Countdown timers and limited stock indicators
5. **Impact**: Showing environmental and financial savings motivates users
6. **Simplicity**: Clean interface with minimal cognitive load
7. **Mobile-First**: Optimized for on-the-go food discovery

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Sufficient color contrast ratios
- Keyboard navigation support
- Screen reader friendly

## Responsive Breakpoints

- Mobile: 0-767px
- Tablet: 768px-1023px
- Desktop: 1024px+

## Animation

- Subtle transitions on hover (300ms)
- Card scale effects for interactivity
- Smooth page transitions
- Loading states with skeleton screens (where applicable)

## Status Indicators

- **Available**: Green badge
- **Limited**: Orange badge (when stock is low)
- **Sold Out**: Gray badge
- **Verified Business**: Green checkmark badge
- **Active Order**: Blue
- **Ready for Pickup**: Green
- **Completed**: Gray
- **Cancelled**: Red
