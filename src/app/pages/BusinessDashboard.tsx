import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  TrendingUp,
  Package,
  DollarSign,
  Leaf,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { Link } from 'react-router';
import { mockDeals, mockBusinesses } from '../data/mockData';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

export function BusinessDashboard() {
  const business = mockBusinesses[0];
  const businessDeals = mockDeals.filter(d => d.businessId === business.id);

  const salesData = [
    { day: 'Mon', sales: 45, revenue: 320 },
    { day: 'Tue', sales: 52, revenue: 380 },
    { day: 'Wed', sales: 38, revenue: 290 },
    { day: 'Thu', sales: 61, revenue: 450 },
    { day: 'Fri', sales: 73, revenue: 520 },
    { day: 'Sat', sales: 85, revenue: 610 },
    { day: 'Sun', sales: 68, revenue: 480 }
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{business.name}</h1>
          <p className="text-muted-foreground">Business Dashboard</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" asChild>
          <Link to="/business/add-listing">
            <Plus className="w-4 h-4 mr-2" />
            Add New Listing
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-primary/10 rounded-full p-3">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">$2,450</p>
          <p className="text-sm text-muted-foreground">Revenue This Week</p>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-[#D97133]/10 rounded-full p-3">
              <Package className="w-6 h-6 text-[#D97133]" />
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">{business.totalSales}</p>
          <p className="text-sm text-muted-foreground">Total Sales</p>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-[#4CAF50]/10 rounded-full p-3">
              <Leaf className="w-6 h-6 text-[#4CAF50]" />
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              +15%
            </Badge>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">{business.wasteReduced} kg</p>
          <p className="text-sm text-muted-foreground">Waste Reduced</p>
        </Card>

        <Card className="p-6 border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="bg-blue-500/10 rounded-full p-3">
              <Package className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">{businessDeals.length}</p>
          <p className="text-sm text-muted-foreground">Active Listings</p>
        </Card>
      </div>

      {/* Analytics */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 border-border">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Sales Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Bar dataKey="sales" fill="#2D8659" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 border-border">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#D97133" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Listings Management */}
      <Card className="p-6 border-border">
        <Tabs defaultValue="active" className="w-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">My Listings</h2>
            <TabsList>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="sold">Sold Out</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="active" className="space-y-4">
            {businessDeals.filter(d => d.status !== 'sold-out').map(deal => (
              <div key={deal.id} className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{deal.title}</h3>
                      <p className="text-sm text-muted-foreground">{deal.category}</p>
                    </div>
                    <Badge className={deal.status === 'available' ? 'bg-primary' : 'bg-[#FF9800]'}>
                      {deal.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm">
                    <div>
                      <span className="text-muted-foreground">Price: </span>
                      <span className="font-semibold text-primary">${deal.discountedPrice}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Stock: </span>
                      <span className="font-semibold text-foreground">{deal.available}/{deal.quantity}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pickup: </span>
                      <span className="font-semibold text-foreground">{deal.pickupTimeStart} - {deal.pickupTimeEnd}</span>
                    </div>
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
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="sold">
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No sold out items</p>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}