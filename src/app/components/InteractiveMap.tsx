import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Link } from 'react-router';
import { MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { StatusBadge } from './StatusBadge';
import type { FoodDeal } from '../data/mockData';

interface InteractiveMapProps {
  deals: FoodDeal[];
  selectedDealId?: string | null;
  onDealSelect?: (dealId: string) => void;
  center?: [number, number];
  zoom?: number;
}

// Custom marker icon
const createCustomIcon = (price: number, isSelected: boolean) => {
  return new Icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
      <svg width="40" height="50" viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#shadow)">
          <circle cx="20" cy="20" r="18" fill="${isSelected ? '#1A5C3A' : '#2D8659'}" stroke="white" stroke-width="3"/>
          <text x="20" y="26" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="white" text-anchor="middle">$${Math.floor(price)}</text>
        </g>
        <path d="M 20 35 L 20 45 L 18 38 Z" fill="${isSelected ? '#1A5C3A' : '#2D8659'}"/>
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.3"/>
          </filter>
        </defs>
      </svg>
    `),
    iconSize: [40, 50],
    iconAnchor: [20, 50],
    popupAnchor: [0, -50],
  });
};

// Component to handle map updates
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
}

export function InteractiveMap({ 
  deals, 
  selectedDealId, 
  onDealSelect, 
  center = [40.7128, -74.0060],
  zoom = 13
}: InteractiveMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ width: '100%', height: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController center={center} zoom={zoom} />
      
      {deals.map((deal) => (
        <Marker
          key={deal.id}
          position={[deal.coordinates.lat, deal.coordinates.lng]}
          icon={createCustomIcon(deal.discountedPrice, selectedDealId === deal.id)}
          eventHandlers={{
            click: () => onDealSelect?.(deal.id),
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              <img 
                src={deal.image} 
                alt={deal.title}
                className="w-full h-24 object-cover rounded-lg mb-2"
              />
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold text-sm line-clamp-1">
                  {deal.title}
                </h3>
                <StatusBadge status={deal.status} />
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
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <MapPin className="w-3 h-3" />
                <span>{deal.distance} km away</span>
              </div>
              <Button size="sm" className="w-full bg-primary hover:bg-primary/90" asChild>
                <Link to={`/deal/${deal.id}`}>
                  View Details
                </Link>
              </Button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}