import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import {
  Settings,
  Bell,
  CreditCard,
  MapPin,
  Heart,
  Award,
  Leaf,
  TrendingDown,
  ShoppingBag,
  LogOut
} from 'lucide-react';
import { mockUser, mockDeals } from '../data/mockData';
import { FoodCard } from '../components/FoodCard';

export function ProfilePage() {
  const favoriteDeals = mockDeals.filter(deal => mockUser.favoriteDeals.includes(deal.id));

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Profile Header */}
      <Card className="p-6 mb-6 border-border">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <Avatar className="w-24 h-24">
            <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
            <AvatarFallback>{mockUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-foreground">{mockUser.name}</h1>
              <Badge className="bg-[#D97133] text-white">
                <Award className="w-3 h-3 mr-1" />
                Eco Warrior
              </Badge>
            </div>
            <p className="text-muted-foreground mb-1">{mockUser.email}</p>
            <p className="text-sm text-muted-foreground">Member since {new Date(mockUser.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
          </div>

          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </Card>

      {/* Impact Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card className="p-6 border-border">
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 rounded-full p-3">
              <TrendingDown className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Money Saved</p>
              <p className="text-2xl font-bold text-foreground">${mockUser.moneySaved}</p>
              <p className="text-xs text-muted-foreground mt-1">Across {mockUser.totalOrders} orders</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start gap-4">
            <div className="bg-[#4CAF50]/10 rounded-full p-3">
              <Leaf className="w-6 h-6 text-[#4CAF50]" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Waste Reduced</p>
              <p className="text-2xl font-bold text-foreground">{mockUser.wasteReduced} kg</p>
              <p className="text-xs text-muted-foreground mt-1">CO₂ equivalent: 42 kg</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start gap-4">
            <div className="bg-[#D97133]/10 rounded-full p-3">
              <ShoppingBag className="w-6 h-6 text-[#D97133]" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-foreground">{mockUser.totalOrders}</p>
              <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Account Settings */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6 border-border">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Account Settings</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={mockUser.name} />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue={mockUser.phone} />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={mockUser.email} />
              </div>
              <Button className="bg-primary hover:bg-primary/90">Save Changes</Button>
            </div>
          </Card>

          {/* Favorite Deals */}
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">
                <Heart className="w-5 h-5 inline mr-2 text-red-500" />
                Favorite Deals
              </h2>
              <Badge variant="secondary">{favoriteDeals.length} saved</Badge>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {favoriteDeals.map(deal => (
                <FoodCard key={deal.id} deal={deal} isFavorite={true} />
              ))}
            </div>
            
            {favoriteDeals.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No favorite deals yet. Start exploring and save your favorites!
              </p>
            )}
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card className="p-6 border-border">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Quick Actions</h2>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <CreditCard className="w-4 h-4 mr-2" />
                Payment Methods
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MapPin className="w-4 h-4 mr-2" />
                Saved Addresses
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Preferences
              </Button>
            </div>
          </Card>

          <Card className="p-6 border-border">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Achievements</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">Eco Warrior</p>
                  <p className="text-xs text-muted-foreground">Saved 25+ kg of food</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                <div className="bg-[#D97133] rounded-full w-10 h-10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">Frequent Saver</p>
                  <p className="text-xs text-muted-foreground">Placed 25+ orders</p>
                </div>
              </div>
            </div>
          </Card>

          <Separator />

          <Button variant="ghost" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}
