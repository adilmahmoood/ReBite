# FreshSaver - Developer Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm package manager
- Modern web browser

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run build
```

### Project Structure
```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components (Radix UI)
│   │   ├── FoodCard.tsx    # Deal card component
│   │   ├── Header.tsx      # App header
│   │   ├── Navigation.tsx  # Bottom navigation
│   │   ├── CountdownTimer.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── InteractiveMap.tsx
│   │   └── LoadingDeals.tsx
│   ├── pages/              # Page components
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── MapPage.tsx
│   │   ├── DealDetailPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── OrdersPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── BusinessDashboard.tsx
│   │   ├── AddListingPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── NotFoundPage.tsx
│   ├── layouts/            # Layout wrappers
│   │   └── MainLayout.tsx
│   ├── data/               # Mock data and types
│   │   └── mockData.ts
│   ├── routes.ts           # React Router configuration
│   └── App.tsx             # Root component
├── styles/
│   ├── fonts.css           # Font imports
│   ├── tailwind.css        # Tailwind directives
│   ├── theme.css           # Custom theme variables
│   └── index.css           # Global styles
└── ...
```

## 📦 Tech Stack Details

### Core Technologies
- **React 18.3.1**: UI library with hooks and functional components
- **TypeScript**: Type safety and better DX
- **Vite**: Fast build tool and dev server
- **React Router 7**: Client-side routing with data mode

### Styling
- **Tailwind CSS v4**: Utility-first CSS framework
- **CSS Custom Properties**: Theme variables in `theme.css`
- **Radix UI**: Accessible component primitives
- **Motion (Framer Motion)**: Smooth animations

### UI Libraries
- **Lucide React**: Icon library
- **Recharts**: Charts and data visualization
- **React Leaflet**: Interactive maps
- **Sonner**: Toast notifications
- **React Hook Form**: Form handling

### Key Dependencies
```json
{
  "motion": "12.23.24",
  "react-router": "7.13.0",
  "lucide-react": "0.487.0",
  "sonner": "2.0.3",
  "recharts": "2.15.2",
  "react-leaflet": "^5.0.0",
  "leaflet": "^1.9.4",
  "react-hook-form": "7.55.0"
}
```

## 🎨 Design System

### Color Tokens
Located in `/src/styles/theme.css`:

```css
:root {
  --primary: #2D8659;           /* Fresh green */
  --secondary: #E8F5E9;         /* Light green */
  --accent: #FFF4E6;            /* Warm orange background */
  --accent-foreground: #D97133; /* Warm orange text */
  --background: #FDFDF9;        /* Soft white */
  --foreground: #1A2B1F;        /* Dark green-gray */
  --muted: #F1F4F2;             /* Muted gray */
  --border: rgba(45, 134, 89, 0.12);
  --radius: 0.75rem;            /* 12px */
}
```

### Typography
- **Font**: System font stack (default)
- **Sizes**: Controlled via CSS custom properties
- **Weights**: 400 (normal), 500 (medium)
- **Line Heights**: 1.5 for body text

### Spacing Scale
Tailwind's default spacing scale (4px increments):
- `p-1` = 4px
- `p-2` = 8px
- `p-3` = 12px
- `p-4` = 16px
- `p-6` = 24px
- `p-8` = 32px

### Components

#### Button
```tsx
import { Button } from './components/ui/button';

<Button variant="default">Primary</Button>
<Button variant="outline">Secondary</Button>
<Button variant="ghost">Tertiary</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
```

#### Card
```tsx
import { Card } from './components/ui/card';

<Card className="p-6">
  Content here
</Card>
```

#### Badge
```tsx
import { Badge } from './components/ui/badge';

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
```

## 🔄 State Management

### Current Approach
- **Local State**: React `useState` for component-level state
- **URL State**: React Router search params for filters
- **Prop Drilling**: For small component trees

### Future Considerations
When scaling, consider:
- **Zustand**: Lightweight state management
- **React Query**: Server state management
- **Context API**: For global app state

## 🗺️ Routing

### Route Structure
```typescript
// src/app/routes.ts
createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: 'home', element: <HomePage /> },
      { path: 'map', element: <MapPage /> },
      { path: 'deal/:id', element: <DealDetailPage /> },
      // ... more routes
    ]
  },
  { path: '*', element: <NotFoundPage /> }
]);
```

### Navigation
```tsx
import { Link, useNavigate } from 'react-router';

// Declarative
<Link to="/home">Home</Link>

// Programmatic
const navigate = useNavigate();
navigate('/checkout/123');
navigate(-1); // Go back
```

### Route Parameters
```tsx
import { useParams } from 'react-router';

function DealDetailPage() {
  const { id } = useParams(); // From /deal/:id
  // ...
}
```

### Search Parameters
```tsx
import { useSearchParams } from 'react-router';

function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const quantity = searchParams.get('quantity') || '1';
  // ...
}
```

## 🎭 Animations

### Motion (Framer Motion)
```tsx
import { motion } from 'motion/react';

// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Slide up
<motion.div
  initial={{ y: 20, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>

// Stagger children
<div className="grid">
  {items.map((item, index) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      {item.content}
    </motion.div>
  ))}
</div>
```

## 📊 Data Structures

### FoodDeal Interface
```typescript
interface FoodDeal {
  id: string;
  businessId: string;
  businessName: string;
  businessType: 'restaurant' | 'bakery' | 'grocery' | 'cafe' | 'other';
  title: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  quantity: number;
  available: number;
  category: string;
  image: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  distance: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  status: 'available' | 'limited' | 'sold-out';
  address: string;
  coordinates: { lat: number; lng: number };
}
```

### Order Interface
```typescript
interface Order {
  id: string;
  userId: string;
  dealId: string;
  businessId: string;
  businessName: string;
  itemName: string;
  quantity: number;
  price: number;
  pickupTime: string;
  status: 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';
  orderDate: string;
  image: string;
  paymentMethod: 'online' | 'at-pickup';
}
```

## 🔔 Notifications

### Toast Notifications (Sonner)
```tsx
import { toast } from 'sonner';

// Success
toast.success('Order placed!', {
  description: 'You saved $10.50',
});

// Error
toast.error('Something went wrong', {
  description: 'Please try again later',
});

// Info
toast('Deal saved', {
  description: 'Added to favorites',
});

// Loading
const promise = saveData();
toast.promise(promise, {
  loading: 'Saving...',
  success: 'Saved!',
  error: 'Failed to save',
});
```

### Setup (already configured)
```tsx
// In MainLayout.tsx
import { Toaster } from '../components/ui/sonner';

<Toaster position="top-center" richColors />
```

## 🗺️ Interactive Map

### React Leaflet Setup
```tsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

<MapContainer center={[40.7128, -74.0060]} zoom={13}>
  <TileLayer
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    attribution='&copy; OpenStreetMap contributors'
  />
  <Marker position={[40.7128, -74.0060]}>
    <Popup>Deal information</Popup>
  </Marker>
</MapContainer>
```

### Custom Icons
```tsx
import { Icon } from 'leaflet';

const customIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,...',
  iconSize: [40, 50],
  iconAnchor: [20, 50],
  popupAnchor: [0, -50],
});
```

## 📝 Forms

### React Hook Form
```tsx
import { useForm } from 'react-hook-form';

function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: true })} />
      {errors.email && <span>Email is required</span>}
      <button type="submit">Submit</button>
    </form>
  );
}
```

## 🎯 Best Practices

### Component Organization
```tsx
// 1. Imports
import { useState } from 'react';
import { Button } from './ui/button';

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
export function MyComponent({ title }: Props) {
  // 4. Hooks
  const [state, setState] = useState(false);
  
  // 5. Event handlers
  const handleClick = () => {
    setState(true);
  };
  
  // 6. Render
  return (
    <div>
      <h1>{title}</h1>
      <Button onClick={handleClick}>Click</Button>
    </div>
  );
}
```

### Performance Tips
- Use `React.memo()` for expensive components
- Debounce search inputs
- Use `useCallback()` for event handlers passed to children
- Optimize images (use WebP, proper sizing)
- Lazy load routes with `React.lazy()`

### Accessibility
- Use semantic HTML (`<button>`, `<nav>`, `<main>`)
- Add ARIA labels where needed
- Ensure keyboard navigation works
- Test with screen readers
- Maintain color contrast ratios (WCAG AA)

## 🧪 Testing (Future)

### Recommended Setup
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

### Example Test
```tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npx vercel
```

### Deploy to Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Environment Variables
Create `.env` file:
```env
VITE_API_URL=https://api.example.com
VITE_MAP_API_KEY=your_key_here
```

Access in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Motion (Framer Motion)](https://motion.dev)
- [Radix UI](https://www.radix-ui.com)
- [React Leaflet](https://react-leaflet.js.org)

### Design Tools
- [Figma](https://figma.com) - Design system
- [Coolors](https://coolors.co) - Color palette generator
- [Unsplash](https://unsplash.com) - Free images

### Learning Resources
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app)
- [Tailwind CSS Tips](https://tailwindcss.com/docs)
- [Framer Motion Tutorial](https://www.framer.com/motion/introduction)

## 🤝 Contributing

### Code Style
- Use TypeScript for all new files
- Follow existing component structure
- Use Tailwind classes (avoid inline styles)
- Add comments for complex logic
- Keep components focused and small

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/my-feature
```

### Commit Convention
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Build/config changes

## 🐛 Common Issues

### Map not displaying
- Ensure Leaflet CSS is imported in `fonts.css`
- Check browser console for errors
- Verify coordinates are valid

### Toast notifications not showing
- Verify `<Toaster />` is in MainLayout
- Check z-index conflicts
- Import from correct path

### Animations not working
- Import from `'motion/react'` not `'framer-motion'`
- Check if `motion` package is installed
- Verify CSS transitions aren't being overridden

## 📞 Support

For questions or issues:
1. Check existing documentation
2. Search GitHub issues
3. Create new issue with details
4. Contact team lead

---

**Happy Coding! 🚀**

Last Updated: February 22, 2026
