import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockDeals } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { Link } from 'react-router';
import { InteractiveMap } from '../components/InteractiveMap';
import { motion } from 'motion/react';

export function MapPage() {
  const [selectedDeal, setSelectedDeal] = useState<string | null>(null);

  return (
    <div className="relative h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)]">
      {/* Interactive Map */}
      <div className="w-full h-full">
        <InteractiveMap 
          deals={mockDeals}
          selectedDealId={selectedDeal}
          onDealSelect={setSelectedDeal}
          center={[40.7128, -74.0060]}
          zoom={13}
        />

        {/* Location button */}
        <Button
          size="icon"
          className="absolute bottom-24 md:bottom-6 right-4 bg-white text-foreground hover:bg-white/90 shadow-lg rounded-full h-12 w-12 z-[1000]"
        >
          <Navigation className="h-5 w-5" />
        </Button>
      </div>

      {/* Deal Cards Carousel */}
      <div className="absolute bottom-20 md:bottom-4 left-0 right-0 px-4 z-[1000]">
        <motion.div 
          className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {mockDeals.map((deal) => (
            <Card
              key={deal.id}
              className={`min-w-[300px] p-4 bg-white border-border cursor-pointer transition-all ${
                selectedDeal === deal.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedDeal(deal.id)}
            >
              <div className="flex gap-3">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm line-clamp-1 text-foreground">
                      {deal.title}
                    </h3>
                    <StatusBadge status={deal.status} className="flex-shrink-0" />
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{deal.businessName}</p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-primary">
                      ${deal.discountedPrice.toFixed(2)}
                    </span>
                    <span className="text-xs text-muted-foreground line-through">
                      ${deal.originalPrice.toFixed(2)}
                    </span>
                    <Badge className="bg-[#D97133] text-white text-xs">
                      -{deal.discountPercent}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{deal.distance} km away</span>
                  </div>
                </div>
              </div>
              <Button size="sm" className="w-full mt-3 bg-primary hover:bg-primary/90" asChild>
                <Link to={`/deal/${deal.id}`}>
                  View Details
                </Link>
              </Button>
            </Card>
          ))}
        </motion.div>
      </div>
    </div>
  );
}