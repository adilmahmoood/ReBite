import { Home, Map, ShoppingBag, User, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { cn } from './ui/utils';

export function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Map, label: 'Map', path: '/map' },
    { icon: ShoppingBag, label: 'Orders', path: '/orders' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border md:hidden z-50">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = path === item.path || (path === '/' && item.path === '/home');
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function DesktopNav() {
  const location = useLocation();
  const path = location.pathname;

  const customerNavItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Map, label: 'Map', path: '/map' },
    { icon: ShoppingBag, label: 'Orders', path: '/orders' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  const businessNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/business/dashboard' },
    { icon: ShoppingBag, label: 'Manage Listings', path: '/business/listings' }
  ];

  const isBusinessRoute = path.startsWith('/business');
  const navItems = isBusinessRoute ? businessNavItems : customerNavItems;

  return (
    <nav className="hidden md:flex items-center gap-6">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = path === item.path || (path === '/' && item.path === '/home');
        
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium',
              isActive 
                ? 'bg-primary text-primary-foreground' 
                : 'text-foreground hover:bg-secondary'
            )}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}