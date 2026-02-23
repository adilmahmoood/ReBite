import { Outlet } from 'react-router';
import { Header } from '../components/Header';
import { BottomNav } from '../components/Navigation';
import { Toaster } from '../components/ui/sonner';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 md:pb-8">
        <Outlet />
      </main>
      <BottomNav />
      <Toaster position="top-center" richColors />
    </div>
  );
}