import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Upload, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { categories } from '../data/mockData';

export function AddListingPage() {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to the backend
    setTimeout(() => {
      navigate('/business/dashboard');
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-3xl">
      <Button
        variant="ghost"
        className="mb-6"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <h1 className="text-3xl font-bold mb-2 text-foreground">Add New Listing</h1>
      <p className="text-muted-foreground mb-8">
        Create a new deal for your surplus food and help reduce waste
      </p>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Image Upload */}
          <Card className="p-6 border-border">
            <Label className="mb-3 block">Product Image</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
              {imagePreview ? (
                <div className="relative inline-block">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-64 rounded-lg"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute top-2 right-2 rounded-full"
                    onClick={() => setImagePreview(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div>
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground">
                    PNG, JPG up to 10MB
                  </p>
                  <Input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="image-upload"
                    onChange={handleImageUpload}
                  />
                  <Label htmlFor="image-upload">
                    <Button type="button" variant="outline" className="mt-4" asChild>
                      <span>Choose File</span>
                    </Button>
                  </Label>
                </div>
              )}
            </div>
          </Card>

          {/* Basic Information */}
          <Card className="p-6 border-border">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Item Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Mixed Vegetable Salad Bowl"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what's included in this deal..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c !== 'All').map(category => (
                      <SelectItem key={category} value={category.toLowerCase()}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Pricing */}
          <Card className="p-6 border-border">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Pricing</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="originalPrice">Original Price ($) *</Label>
                <Input
                  id="originalPrice"
                  type="number"
                  step="0.01"
                  placeholder="12.99"
                  required
                />
              </div>

              <div>
                <Label htmlFor="discountedPrice">Discounted Price ($) *</Label>
                <Input
                  id="discountedPrice"
                  type="number"
                  step="0.01"
                  placeholder="4.99"
                  required
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              💡 We recommend discounts of 50-70% for best results
            </p>
          </Card>

          {/* Availability */}
          <Card className="p-6 border-border">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Availability</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="quantity">Quantity Available *</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  placeholder="5"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pickupStart">Pickup Start Time *</Label>
                  <Input
                    id="pickupStart"
                    type="time"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="pickupEnd">Pickup End Time *</Label>
                  <Input
                    id="pickupEnd"
                    type="time"
                    required
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Pickup Location */}
          <Card className="p-6 border-border">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Pickup Location</h3>
            <div>
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                placeholder="123 Green St, Downtown"
                required
              />
              <p className="text-sm text-muted-foreground mt-2">
                This will be shown to customers after they reserve
              </p>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
              Publish Listing
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
