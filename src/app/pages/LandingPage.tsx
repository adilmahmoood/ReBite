import { Button } from '../components/ui/button';
import { ArrowRight, Leaf, MapPin, ShoppingBag, TrendingDown, Heart, Star, Users } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '../components/ui/card';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8F5E9] to-white">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-full p-2">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-2xl text-foreground">FreshSaver</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/login">Log In</Link>
            </Button>
            <Button className="bg-primary hover:bg-primary/90" asChild>
              <Link to="/login?signup=true">Sign Up</Link>
            </Button>
          </div>
        </nav>
      </header>

      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-[#FFF4E6] text-[#D97133] px-4 py-2 rounded-full text-sm font-medium mb-6">
              🌍 Save Money • Reduce Waste
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Delicious Food at{' '}
              <span className="text-primary">50-70% Off</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Discover amazing deals on surplus food from restaurants and stores near you. 
              Save money while fighting food waste and helping the planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg h-14 px-8" asChild>
                <Link to="/home">
                  Start Saving Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-14 px-8" asChild>
                <Link to="/business/dashboard">
                  For Businesses
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-primary">250K+</div>
                <div className="text-sm text-muted-foreground">Meals Saved</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">15K+</div>
                <div className="text-sm text-muted-foreground">Happy Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Partners</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
                alt="Delicious food"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="bg-[#E8F5E9] rounded-full p-3">
                  <TrendingDown className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">60% Off</div>
                  <div className="text-sm text-muted-foreground">Average Savings</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in three simple steps and start saving money while reducing food waste
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center border-border hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">1. Discover Deals</h3>
              <p className="text-muted-foreground">
                Browse available food deals from restaurants and stores nearby using our map or list view
              </p>
            </Card>

            <Card className="p-6 text-center border-border hover:shadow-lg transition-shadow">
              <div className="bg-[#D97133]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-[#D97133]" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">2. Reserve Your Meal</h3>
              <p className="text-muted-foreground">
                Choose your favorite deal and reserve it with just a few taps. Pay online or at pickup
              </p>
            </Card>

            <Card className="p-6 text-center border-border hover:shadow-lg transition-shadow">
              <div className="bg-[#4CAF50]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[#4CAF50]" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">3. Enjoy & Save</h3>
              <p className="text-muted-foreground">
                Pick up your meal during the time window and enjoy delicious food at a great price
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-white to-[#E8F5E9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose FreshSaver?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of users who are making a difference, one meal at a time
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-border">
              <TrendingDown className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2 text-foreground">Huge Savings</h3>
              <p className="text-sm text-muted-foreground">
                Save 50-70% on quality meals from local restaurants
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-border">
              <Leaf className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2 text-foreground">Eco-Friendly</h3>
              <p className="text-sm text-muted-foreground">
                Help reduce food waste and support sustainability
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-border">
              <Star className="w-10 h-10 text-[#FF9800] mb-4" />
              <h3 className="font-semibold mb-2 text-foreground">Quality Food</h3>
              <p className="text-sm text-muted-foreground">
                Fresh, delicious meals from verified businesses
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-border">
              <Users className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2 text-foreground">Community</h3>
              <p className="text-sm text-muted-foreground">
                Join a growing movement of conscious consumers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Saving?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join FreshSaver today and discover delicious deals in your neighborhood
          </p>
          <Button size="lg" variant="secondary" className="h-14 px-8 text-lg" asChild>
            <Link to="/home">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary rounded-full p-2">
                  <Leaf className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-foreground">FreshSaver</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Fighting food waste, one meal at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">For Customers</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">How it works</a></li>
                <li><a href="#" className="hover:text-primary">Browse deals</a></li>
                <li><a href="#" className="hover:text-primary">Mobile app</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">For Businesses</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Become a partner</a></li>
                <li><a href="#" className="hover:text-primary">Business solutions</a></li>
                <li><a href="#" className="hover:text-primary">Success stories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About us</a></li>
                <li><a href="#" className="hover:text-primary">Contact</a></li>
                <li><a href="#" className="hover:text-primary">Privacy policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            © 2026 FreshSaver. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}