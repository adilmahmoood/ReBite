import { createBrowserRouter } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { MapPage } from './pages/MapPage';
import { DealDetailPage } from './pages/DealDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProfilePage } from './pages/ProfilePage';
import { BusinessDashboard } from './pages/BusinessDashboard';
import { AddListingPage } from './pages/AddListingPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { MainLayout } from './layouts/MainLayout';
import { NotFoundPage } from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />
  },
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: 'home', element: <HomePage /> },
      { path: 'map', element: <MapPage /> },
      { path: 'deal/:id', element: <DealDetailPage /> },
      { path: 'checkout/:id', element: <CheckoutPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'business/dashboard', element: <BusinessDashboard /> },
      { path: 'business/add-listing', element: <AddListingPage /> },
      { path: 'admin', element: <AdminDashboard /> }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
]);
