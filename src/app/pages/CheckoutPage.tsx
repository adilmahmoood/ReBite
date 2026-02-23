import { useParams, useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import { ArrowLeft, CreditCard, Wallet, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Input } from '../components/ui/input';
import { Separator } from '../components/ui/separator';
import { mockDeals } from '../data/mockData';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const quantity = parseInt(searchParams.get('quantity') || '1');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'at-pickup'>('online');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deal = mockDeals.find(d => d.id === id);

  if (!deal) {
    return null;
  }

  const subtotal = deal.discountedPrice * quantity;
  const serviceFee = 0.99;
  const total = subtotal + serviceFee;
  const savings = (deal.originalPrice - deal.discountedPrice) * quantity;

  const handlePlaceOrder = () => {
    toast.success('Order placed successfully! 🎉', {
      description: `You saved $${savings.toFixed(2)} and helped reduce food waste!`,
    });
    setOrderPlaced(true);
    setTimeout(() => {
      navigate('/orders');
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, type: 'spring' }}
        >
          <Card className="max-w-md w-full p-8 text-center border-border">
            <motion.div 
              className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </motion.div>
            <h2 className="text-2xl font-bold mb-2 text-foreground">Order Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your order has been placed successfully. Check your orders page for details.
            </p>
            <div className="space-y-3">
              <Button onClick={() => navigate('/orders')} className="w-full bg-primary">
                View Orders
              </Button>
              <Button onClick={() => navigate('/home')} variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <h1 className="text-3xl font-bold mb-8 text-foreground">Checkout</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {/* Pickup Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 border-border">
                <h2 className="text-xl font-semibold mb-4 text-foreground">Pickup Information</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">{deal.address}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pickup Window</p>
                    <p className="font-medium text-foreground">
                      Today, {deal.pickupTimeStart} - {deal.pickupTimeEnd}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Business</p>
                    <p className="font-medium text-foreground">{deal.businessName}</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Card className="p-6 border-border">
                <h2 className="text-xl font-semibold mb-4 text-foreground">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Sarah Johnson" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="sarah.johnson@email.com" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue="(555) 987-6543" />
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Card className="p-6 border-border">
                <h2 className="text-xl font-semibold mb-4 text-foreground">Payment Method</h2>
                <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 border border-border rounded-lg p-4 cursor-pointer hover:bg-secondary">
                      <RadioGroupItem value="online" id="online" />
                      <Label htmlFor="online" className="flex items-center gap-3 cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">Pay Online</p>
                          <p className="text-sm text-muted-foreground">Secure payment via credit/debit card</p>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 border border-border rounded-lg p-4 cursor-pointer hover:bg-secondary">
                      <RadioGroupItem value="at-pickup" id="at-pickup" />
                      <Label htmlFor="at-pickup" className="flex items-center gap-3 cursor-pointer flex-1">
                        <Wallet className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">Pay at Pickup</p>
                          <p className="text-sm text-muted-foreground">Cash or card at the store</p>
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {paymentMethod === 'online' && (
                  <motion.div 
                    className="mt-6 space-y-4 pt-6 border-t border-border"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <Card className="p-6 sticky top-20 border-border">
                <h2 className="text-xl font-semibold mb-4 text-foreground">Order Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <img
                      src={deal.image}
                      alt={deal.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm mb-1 text-foreground">{deal.title}</h3>
                      <p className="text-xs text-muted-foreground mb-1">{deal.businessName}</p>
                      <p className="text-sm font-semibold text-primary">
                        ${deal.discountedPrice.toFixed(2)} × {quantity}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service Fee</span>
                      <span className="font-medium text-foreground">${serviceFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-primary">
                      <span>You Save</span>
                      <span className="font-semibold">-${savings.toFixed(2)}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-primary">${total.toFixed(2)}</span>
                  </div>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                    onClick={handlePlaceOrder}
                  >
                    Place Order
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By placing this order, you agree to our terms and conditions
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
