import { Link } from 'react-router';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, MapPin, Star } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { StatusBadge } from './StatusBadge';
import type { FoodDeal } from '../data/mockData';
import { useState } from 'react';
import { cn } from './ui/utils';
import { toast } from 'sonner';

interface FoodCardProps {
  deal: FoodDeal;
  onFavoriteToggle?: (dealId: string) => void;
  isFavorite?: boolean;
}

export function FoodCard({ deal, onFavoriteToggle, isFavorite = false }: FoodCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newFavoriteState = !favorite;
    setFavorite(newFavoriteState);
    onFavoriteToggle?.(deal.id);
    
    if (newFavoriteState) {
      toast.success('Added to favorites! ❤️', {
        description: `${deal.title} saved for later`,
      });
    } else {
      toast('Removed from favorites', {
        description: `${deal.title} removed`,
      });
    }
  };

  return (
    <Link to={`/deal/${deal.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group border-border">
        <div className="relative">
          <img
            src={deal.image}
            alt={deal.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="bg-[#D97133] text-white font-semibold shadow-md">
              -{deal.discountPercent}%
            </Badge>
            <StatusBadge status={deal.status} />
          </div>
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
          >
            <Heart
              className={cn(
                'w-5 h-5 transition-colors',
                favorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
              )}
            />
          </button>
          {deal.verified && (
            <div className="absolute bottom-3 right-3 bg-[#2D8659] text-white text-xs px-2 py-1 rounded-full">
              ✓ Verified
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                {deal.title}
              </h3>
              <p className="text-sm text-muted-foreground">{deal.businessName}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {deal.description}
          </p>

          <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[#FF9800] text-[#FF9800]" />
              <span>{deal.rating}</span>
              <span className="text-xs">({deal.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{deal.distance} km</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#2D8659]">
                ${deal.discountedPrice.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                ${deal.originalPrice.toFixed(2)}
              </span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {deal.available} left
            </Badge>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="text-sm">
              <div className="text-muted-foreground">Pickup</div>
              <div className="font-medium text-foreground">
                {deal.pickupTimeStart} - {deal.pickupTimeEnd}
              </div>
            </div>
            <CountdownTimer targetTime={deal.pickupTimeEnd} className="text-[#D97133] font-medium" />
          </div>
        </div>
      </Card>
    </Link>
  );
}