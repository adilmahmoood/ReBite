import { Link } from 'react-router';
import { Home, Search, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion } from 'motion/react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8F5E9] to-white flex items-center justify-center p-4">
      <motion.div 
        className="text-center max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-8"
        >
          <div className="text-9xl font-bold text-primary mb-4">404</div>
          <div className="text-2xl font-semibold text-foreground mb-2">Page Not Found</div>
          <p className="text-muted-foreground mb-8">
            Oops! The page you're looking for has been eaten... or maybe it never existed. 🍽️
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row gap-3 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto" asChild>
            <Link to="/home">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" className="w-full sm:w-auto" asChild>
            <Link to="/map">
              <MapPin className="w-4 h-4 mr-2" />
              Browse Map
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <p className="text-sm text-muted-foreground mb-4">Popular links:</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/home" className="text-primary hover:underline">Deals</Link>
            <Link to="/orders" className="text-primary hover:underline">My Orders</Link>
            <Link to="/profile" className="text-primary hover:underline">Profile</Link>
            <Link to="/" className="text-primary hover:underline">Landing Page</Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}