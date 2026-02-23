import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, MapPin, Clock, Star, Heart, Share2, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { StatusBadge } from '../components/StatusBadge';
import { mockDeals } from '../data/mockData';
import { useState } from 'react';

export function DealDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const deal = mockDeals.find(d => d.id === id);

  if (!deal) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Deal not found</h2>
        <Button onClick={() => navigate('/home')}>Back to Home</Button>
      </div>
    );
  }

  const totalPrice = deal.discountedPrice * quantity;

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px]">
        <img
          src={deal.image}
          alt={deal.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-4 left-4 rounded-full"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
          <Button size="icon" variant="secondary" className="rounded-full">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex gap-2 mb-2">
            <Badge className="bg-[#D97133] text-white">
              -{deal.discountPercent}% OFF
            </Badge>
            <StatusBadge status={deal.status} />
            {deal.verified && (
              <Badge className="bg-primary text-white">
                ✓ Verified
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="md:col-span-2 space-y-6">
            {/* Title and Business */}
            <div>
              <h1 className="text-3xl font-bold mb-2 text-foreground">{deal.title}</h1>
              <Link to={`/business/${deal.businessId}`}>
                <p className="text-lg text-primary hover:underline">{deal.businessName}</p>
              </Link>
              <p className="text-sm text-muted-foreground">{deal.businessType}</p>
            </div>

            {/* Rating and Distance */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-[#FF9800] text-[#FF9800]" />
                <span className="font-semibold">{deal.rating}</span>
                <span className="text-muted-foreground">({deal.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>{deal.distance} km away</span>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{deal.description}</p>
            </div>

            <Separator />

            {/* Pickup Details */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Pickup Information</h2>
              <Card className="p-4 bg-secondary border-none">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Pickup Time</p>
                      <p className="text-sm text-muted-foreground">
                        Today, {deal.pickupTimeStart} - {deal.pickupTimeEnd}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-sm text-muted-foreground">{deal.address}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <Separator />

            {/* What's Included */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">What's Included</h2>
              <ul className="space-y-2">
                {['Freshly prepared food', 'Eco-friendly packaging', 'Full portion size', 'Quality guaranteed'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reviews Preview */}
            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Recent Reviews</h2>
              <div className="space-y-4">
                {[
                  { name: 'Emily R.', rating: 5, comment: 'Amazing deal! Fresh and delicious food. Will order again!', date: '2 days ago' },
                  { name: 'Michael T.', rating: 4, comment: 'Great value for money. Pickup was smooth and quick.', date: '5 days ago' }
                ].map((review, i) => (
                  <Card key={i} className="p-4 border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'fill-[#FF9800] text-[#FF9800]' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-medium text-foreground">{review.name}</span>
                      <span className="text-xs text-muted-foreground">• {review.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="md:col-span-1">
            <Card className="p-6 sticky top-20 border-border">
              <div className="space-y-4">
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-bold text-primary">
                      ${deal.discountedPrice.toFixed(2)}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      ${deal.originalPrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">per portion</p>
                </div>

                <Separator />

                <div>
                  <label className="text-sm font-medium mb-2 block">Quantity</label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity === 1}
                    >
                      -
                    </Button>
                    <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.min(deal.available, quantity + 1))}
                      disabled={quantity >= deal.available}
                    >
                      +
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {deal.available} portions available
                  </p>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="font-medium">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                  onClick={() => navigate(`/checkout/${deal.id}?quantity=${quantity}`)}
                  disabled={deal.status === 'sold-out'}
                >
                  {deal.status === 'sold-out' ? 'Sold Out' : 'Reserve Now'}
                </Button>

                <div className="bg-accent rounded-lg p-3 text-sm">
                  <p className="text-accent-foreground">
                    <strong>💡 Tip:</strong> Reserve now to secure your deal. Pay online or at pickup.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
