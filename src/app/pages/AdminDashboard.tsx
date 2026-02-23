import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import {
  Users,
  Store,
  Package,
  TrendingUp,
  Search,
  MoreVertical,
  CheckCircle,
  XCircle,
  Eye
} from 'lucide-react';
import { mockBusinesses, mockDeals, mockUser } from '../data/mockData';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export function AdminDashboard() {
  const platformData = [
    { month: 'Jan', users: 1200, businesses: 85, deals: 450 },
    { month: 'Feb', users: 1450, businesses: 102, deals: 520 },
    { month: 'Mar', users: 1680, businesses: 118, deals: 610 },
    { month: 'Apr', users: 1920, businesses: 135, deals: 720 },
    { month: 'May', users: 2180, businesses: 156, deals: 840 },
    { month: 'Jun', users: 2450, businesses: 178, deals: 950 }
  ];

  const categoryData = [
    { name: 'Bakery', value: 28, color: '#2D8659' },
    { name: 'Restaurant', value: 35, color: '#D97133' },
    { name: 'Grocery', value: 20, color: '#4CAF50' },
    { name: 'Cafe', value: 17, color: '#FF9800' }
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Platform management and analytics</p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-primary/10 rounded-full p-3">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +15%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">15,234</p>
          <p className="text-sm text-muted-foreground">Total Users</p>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-[#D97133]/10 rounded-full p-3">
              <Store className="w-6 h-6 text-[#D97133]" />
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">542</p>
          <p className="text-sm text-muted-foreground">Active Businesses</p>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-[#4CAF50]/10 rounded-full p-3">
              <Package className="w-6 h-6 text-[#4CAF50]" />
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +22%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">3,456</p>
          <p className="text-sm text-muted-foreground">Active Listings</p>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-blue-500/10 rounded-full p-3">
              <TrendingUp className="w-6 h-6 text-blue-500" />
            </div>
            <Badge variant="secondary" className="text-xs">
              +18%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">$125K</p>
          <p className="text-sm text-muted-foreground">Monthly Revenue</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card className="p-6 border-border md:col-span-2">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Platform Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Bar dataKey="users" fill="#2D8659" radius={[8, 8, 0, 0]} />
              <Bar dataKey="deals" fill="#D97133" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 border-border">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-xs text-muted-foreground">{cat.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Management Tabs */}
      <Card className="p-6 border-border">
        <Tabs defaultValue="businesses" className="w-full">
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="businesses">Businesses</TabsTrigger>
              <TabsTrigger value="listings">Listings</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>
            
            <div className="relative w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search..." className="pl-10" />
            </div>
          </div>

          {/* Businesses Tab */}
          <TabsContent value="businesses" className="space-y-3">
            {mockBusinesses.map(business => (
              <div key={business.id} className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                <img
                  src={business.image}
                  alt={business.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{business.name}</h3>
                    {business.verified && (
                      <Badge className="bg-primary text-xs">Verified</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{business.type}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>📦 {business.totalListings} listings</span>
                    <span>💰 {business.totalSales} sales</span>
                    <span>⭐ {business.rating}</span>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <XCircle className="w-4 h-4 mr-2" />
                      Suspend
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings" className="space-y-3">
            {mockDeals.slice(0, 5).map(deal => (
              <div key={deal.id} className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{deal.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{deal.businessName}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>${deal.discountedPrice}</span>
                    <span>-{deal.discountPercent}% off</span>
                    <span>{deal.available} left</span>
                  </div>
                </div>

                <Badge className={deal.status === 'available' ? 'bg-primary' : 'bg-gray-400'}>
                  {deal.status}
                </Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <XCircle className="w-4 h-4 mr-2" />
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-3">
            {[mockUser, {...mockUser, id: '2', name: 'John Doe'}, {...mockUser, id: '3', name: 'Emily Smith'}].map(user => (
              <div key={user.id} className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 object-cover rounded-full"
                />
                
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{user.name}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                    <span>📦 {user.totalOrders} orders</span>
                    <span>💰 ${user.moneySaved} saved</span>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      View Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <XCircle className="w-4 h-4 mr-2" />
                      Suspend
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
