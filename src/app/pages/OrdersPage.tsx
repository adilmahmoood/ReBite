import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Clock, MapPin, Phone, CheckCircle2, Package, XCircle } from 'lucide-react';
import { mockOrders } from '../data/mockData';
import { Link } from 'react-router';

export function OrdersPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-500 text-white';
      case 'ready':
        return 'bg-primary text-white';
      case 'completed':
        return 'bg-gray-500 text-white';
      case 'cancelled':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'ready':
        return <Package className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const activeOrders = mockOrders.filter(o => ['confirmed', 'ready'].includes(o.status));
  const pastOrders = mockOrders.filter(o => ['completed', 'cancelled'].includes(o.status));

  const OrderCard = ({ order }: { order: typeof mockOrders[0] }) => (
    <Card className="p-4 border-border">
      <div className="flex gap-4">
        <img
          src={order.image}
          alt={order.itemName}
          className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">{order.itemName}</h3>
              <p className="text-sm text-muted-foreground">{order.businessName}</p>
            </div>
            <Badge className={getStatusColor(order.status)}>
              <span className="flex items-center gap-1">
                {getStatusIcon(order.status)}
                {order.status}
              </span>
            </Badge>
          </div>

          <div className="space-y-2 text-sm mb-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Pickup: {order.pickupTime}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Package className="w-4 h-4" />
              <span>Quantity: {order.quantity} × ${order.price.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground">Total Paid</p>
              <p className="text-lg font-bold text-primary">${order.price.toFixed(2)}</p>
            </div>
            
            <div className="flex gap-2">
              {order.status === 'ready' && (
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Get Directions
                </Button>
              )}
              {order.status === 'completed' && (
                <Button size="sm" variant="outline">
                  Order Again
                </Button>
              )}
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-foreground">My Orders</h1>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="active">
            Active Orders ({activeOrders.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past Orders ({pastOrders.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeOrders.length === 0 ? (
            <Card className="p-12 text-center border-border">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">No Active Orders</h3>
              <p className="text-muted-foreground mb-6">
                You don't have any active orders at the moment
              </p>
              <Button className="bg-primary hover:bg-primary/90" asChild>
                <Link to="/home">
                  Browse Deals
                </Link>
              </Button>
            </Card>
          ) : (
            <>
              {activeOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastOrders.length === 0 ? (
            <Card className="p-12 text-center border-border">
              <CheckCircle2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">No Past Orders</h3>
              <p className="text-muted-foreground">
                Your completed orders will appear here
              </p>
            </Card>
          ) : (
            <>
              {pastOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))}
            </>
          )}
        </TabsContent>
      </Tabs>

      {/* Impact Summary */}
      <Card className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-[#4CAF50]/10 border-primary/20">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Your Impact</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">{mockOrders.length}</div>
            <div className="text-sm text-muted-foreground">Orders Placed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">$89.50</div>
            <div className="text-sm text-muted-foreground">Money Saved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">7.2 kg</div>
            <div className="text-sm text-muted-foreground">Waste Reduced</div>
          </div>
        </div>
      </Card>
    </div>
  );
}