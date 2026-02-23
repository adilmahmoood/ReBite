import { useState } from 'react';
import { Search, Filter, MapPin, SlidersHorizontal } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { Slider } from '../components/ui/slider';
import { FoodCard } from '../components/FoodCard';
import { mockDeals, categories, mockUser } from '../data/mockData';
import { motion } from 'motion/react';

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxDistance, setMaxDistance] = useState([5]);
  const [priceRange, setPriceRange] = useState([0, 20]);
  const [sortBy, setSortBy] = useState('distance');
  const [favorites, setFavorites] = useState<string[]>(mockUser.favoriteDeals);

  const handleFavoriteToggle = (dealId: string) => {
    setFavorites(prev => 
      prev.includes(dealId) 
        ? prev.filter(id => id !== dealId)
        : [...prev, dealId]
    );
  };

  const filteredDeals = mockDeals
    .filter(deal => {
      const matchesSearch = deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          deal.businessName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || deal.category === selectedCategory;
      const matchesDistance = deal.distance <= maxDistance[0];
      const matchesPrice = deal.discountedPrice >= priceRange[0] && deal.discountedPrice <= priceRange[1];
      return matchesSearch && matchesCategory && matchesDistance && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance;
      if (sortBy === 'price-low') return a.discountedPrice - b.discountedPrice;
      if (sortBy === 'price-high') return b.discountedPrice - a.discountedPrice;
      if (sortBy === 'discount') return b.discountPercent - a.discountPercent;
      return 0;
    });

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Welcome Banner */}
      <motion.div 
        className="bg-gradient-to-r from-primary to-[#4CAF50] rounded-2xl p-6 md:p-8 text-white mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Welcome back, {mockUser.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-white/90 mb-4">
              Discover amazing deals near you and make a difference
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                💰 Saved: <span className="font-semibold">${mockUser.moneySaved}</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                🌍 Reduced: <span className="font-semibold">{mockUser.wasteReduced} kg</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                📦 Orders: <span className="font-semibold">{mockUser.totalOrders}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-xl border border-border p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for food, restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="distance">Nearest</SelectItem>
                <SelectItem value="price-low">Price: Low</SelectItem>
                <SelectItem value="price-high">Price: High</SelectItem>
                <SelectItem value="discount">Discount %</SelectItem>
              </SelectContent>
            </Select>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="space-y-6 mt-6">
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Max Distance: {maxDistance[0]} km
                    </label>
                    <Slider
                      value={maxDistance}
                      onValueChange={setMaxDistance}
                      max={10}
                      min={1}
                      step={0.5}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={30}
                      min={0}
                      step={1}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">Availability</label>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        Available Now
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Today
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Tomorrow
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            className={`cursor-pointer whitespace-nowrap ${
              selectedCategory === category 
                ? 'bg-primary hover:bg-primary/90' 
                : 'hover:bg-secondary'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Location indicator */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <MapPin className="w-4 h-4" />
        <span>Showing deals near Downtown • {filteredDeals.length} available</span>
      </div>

      {/* Food Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeals.map((deal, index) => (
          <motion.div
            key={deal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <FoodCard
              deal={deal}
              onFavoriteToggle={handleFavoriteToggle}
              isFavorite={favorites.includes(deal.id)}
            />
          </motion.div>
        ))}
      </div>

      {filteredDeals.length === 0 && (
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-muted-foreground">No deals found matching your criteria</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setMaxDistance([5]);
              setPriceRange([0, 20]);
            }}
          >
            Clear Filters
          </Button>
        </motion.div>
      )}
    </div>
  );
}
