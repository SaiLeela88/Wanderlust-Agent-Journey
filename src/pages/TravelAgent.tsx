
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, DollarSign, Utensils, Plane, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TravelPlan {
  destination: string;
  days: number;
  budget: number;
  preferences: string;
  itinerary?: string[];
  restaurants?: Array<{
    name: string;
    cuisine: string;
    priceRange: string;
    rating: number;
  }>;
}

const TravelAgent = () => {
  const [formData, setFormData] = useState({
    destination: '',
    days: 1,
    budget: 1000,
    preferences: ''
  });
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateTravelPlan = async () => {
    setIsLoading(true);
    try {
      // This would be where we'd call the AI API with the provided keys
      // For now, we'll simulate the response
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockPlan: TravelPlan = {
        ...formData,
        itinerary: [
          `Day 1: Arrival in ${formData.destination} - Check-in and city orientation`,
          `Day 2: Main attractions and cultural sites`,
          `Day 3: Local experiences and hidden gems`,
          ...(formData.days > 3 ? [`Day 4: Adventure activities and nature`] : []),
          ...(formData.days > 4 ? [`Day 5: Shopping and relaxation`] : []),
        ].slice(0, formData.days),
        restaurants: [
          { name: "Local Delights", cuisine: "Traditional", priceRange: "$", rating: 4.2 },
          { name: "Gourmet Corner", cuisine: "International", priceRange: "$$", rating: 4.5 },
          { name: "Street Food Paradise", cuisine: "Local Street Food", priceRange: "$", rating: 4.0 },
          { name: "Fine Dining Experience", cuisine: "Contemporary", priceRange: "$$$", rating: 4.8 },
        ]
      };

      setTravelPlan(mockPlan);
      toast({
        title: "Travel Plan Generated!",
        description: `Your ${formData.days}-day trip to ${formData.destination} is ready!`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate travel plan. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
            <Plane className="h-8 w-8 text-blue-600" />
            AI Travel Agent
          </h1>
          <p className="text-lg text-gray-600">Plan your perfect trip with AI-powered recommendations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Trip Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  placeholder="e.g., Paris, Tokyo, New York"
                  value={formData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="days" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Number of Days
                </Label>
                <Input
                  id="days"
                  type="number"
                  min="1"
                  max="30"
                  value={formData.days}
                  onChange={(e) => handleInputChange('days', parseInt(e.target.value))}
                />
              </div>

              <div>
                <Label htmlFor="budget" className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Budget (USD)
                </Label>
                <Input
                  id="budget"
                  type="number"
                  min="100"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', parseInt(e.target.value))}
                />
              </div>

              <div>
                <Label htmlFor="preferences">Travel Preferences</Label>
                <Textarea
                  id="preferences"
                  placeholder="e.g., I love museums, local food, outdoor activities..."
                  value={formData.preferences}
                  onChange={(e) => handleInputChange('preferences', e.target.value)}
                />
              </div>

              <Button 
                onClick={generateTravelPlan}
                disabled={!formData.destination || isLoading}
                className="w-full"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Generating Plan...
                  </div>
                ) : (
                  'Generate Travel Plan'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {travelPlan && (
              <>
                {/* Itinerary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Daily Itinerary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {travelPlan.itinerary?.map((day, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                          <Badge variant="secondary" className="min-w-fit">
                            Day {index + 1}
                          </Badge>
                          <p className="text-sm text-gray-700">{day}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Restaurants */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Utensils className="h-5 w-5" />
                      Recommended Restaurants
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {travelPlan.restaurants?.map((restaurant, index) => (
                        <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
                            <div className="flex items-center gap-1">
                              <span className="text-yellow-500">★</span>
                              <span className="text-sm text-gray-600">{restaurant.rating}</span>
                            </div>
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            <Badge variant="outline">{restaurant.cuisine}</Badge>
                            <Badge variant="outline">{restaurant.priceRange}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Budget Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Budget Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Accommodation ({travelPlan.days} nights)</span>
                        <span>${Math.round(travelPlan.budget * 0.4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Food & Dining</span>
                        <span>${Math.round(travelPlan.budget * 0.3)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Activities & Attractions</span>
                        <span>${Math.round(travelPlan.budget * 0.2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transportation</span>
                        <span>${Math.round(travelPlan.budget * 0.1)}</span>
                      </div>
                      <hr className="my-2" />
                      <div className="flex justify-between font-semibold">
                        <span>Total Budget</span>
                        <span>${travelPlan.budget}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {!travelPlan && (
              <Card className="h-64 flex items-center justify-center">
                <CardContent>
                  <div className="text-center text-gray-500">
                    <Plane className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Fill in the trip details to generate your personalized travel plan</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelAgent;
