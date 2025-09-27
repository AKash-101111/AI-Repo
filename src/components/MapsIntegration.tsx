import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  MapPin, 
  Navigation, 
  Phone, 
  Clock, 
  Star, 
  Search,
  Filter,
  Route,
  Building2,
  Cross,
  Pill,
  Calendar,
  Stethoscope,
  Car,
  PersonStanding
} from "lucide-react";

interface MapsIntegrationProps {
  language: string;
}

export function MapsIntegration({ language }: MapsIntegrationProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const isEnglish = language === 'en';

  const text = {
    title: isEnglish ? 'Find Healthcare Near You' : 'अपने पास स्वास्थ्य सेवा खोजें',
    hospitals: isEnglish ? 'Hospitals' : 'अस्पताल',
    clinics: isEnglish ? 'Clinics' : 'क्लीनिक',
    pharmacies: isEnglish ? 'Pharmacies' : 'फार्मेसी',
    search: isEnglish ? 'Search location...' : 'स्थान खोजें...',
    directions: isEnglish ? 'Get Directions' : 'दिशाएं प्���ाप्त करें',
    call: isEnglish ? 'Call' : 'कॉल करें'
  };

  // Mock location data
  const hospitals = [
    {
      id: '1',
      name: 'City General Hospital',
      type: 'General Hospital',
      distance: '0.8 miles',
      rating: 4.5,
      address: '123 Medical Center Dr',
      phone: '+1 (555) 123-4567',
      hours: '24/7 Emergency',
      specialties: ['Emergency', 'Cardiology', 'Surgery'],
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
      id: '2', 
      name: 'St. Mary\'s Medical Center',
      type: 'Medical Center',
      distance: '1.2 miles',
      rating: 4.7,
      address: '456 Healthcare Blvd',
      phone: '+1 (555) 234-5678',
      hours: 'Mon-Fri: 6AM-10PM',
      specialties: ['Oncology', 'Pediatrics', 'Radiology'],
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    {
      id: '3',
      name: 'Regional Heart Institute',
      type: 'Specialty Hospital',
      distance: '2.1 miles', 
      rating: 4.8,
      address: '789 Cardiac Way',
      phone: '+1 (555) 345-6789',
      hours: 'Mon-Sat: 7AM-7PM',
      specialties: ['Cardiology', 'Cardiac Surgery'],
      coordinates: { lat: 40.7358, lng: -74.1728 }
    }
  ];

  const clinics = [
    {
      id: '1',
      name: 'QuickCare Medical Clinic',
      type: 'Urgent Care',
      distance: '0.5 miles',
      rating: 4.2,
      address: '321 Quick St',
      phone: '+1 (555) 111-2222',
      hours: 'Daily: 8AM-8PM',
      services: ['Walk-in', 'Lab Tests', 'X-Ray'],
      coordinates: { lat: 40.7505, lng: -73.9934 }
    },
    {
      id: '2',
      name: 'Family Health Center',
      type: 'Family Practice',
      distance: '0.9 miles',
      rating: 4.4,
      address: '654 Family Ave',
      phone: '+1 (555) 222-3333',
      hours: 'Mon-Fri: 8AM-6PM',
      services: ['Primary Care', 'Pediatrics', 'Vaccines'],
      coordinates: { lat: 40.7282, lng: -73.7949 }
    }
  ];

  const pharmacies = [
    {
      id: '1',
      name: 'CVS Pharmacy',
      type: 'Chain Pharmacy',
      distance: '0.3 miles',
      rating: 4.1,
      address: '147 Main Street',
      phone: '+1 (555) 333-4444',
      hours: 'Mon-Sat: 8AM-10PM, Sun: 9AM-9PM',
      services: ['Prescription Pickup', 'Vaccines', 'Health Screenings'],
      inStock: true,
      coordinates: { lat: 40.7614, lng: -73.9776 }
    },
    {
      id: '2',
      name: 'Walgreens',
      type: 'Chain Pharmacy', 
      distance: '0.6 miles',
      rating: 4.0,
      address: '258 Health Plaza',
      phone: '+1 (555) 444-5555',
      hours: 'Daily: 7AM-11PM',
      services: ['24hr Pickup', 'Drive-thru', 'Delivery'],
      inStock: true,
      coordinates: { lat: 40.7831, lng: -73.9712 }
    },
    {
      id: '3',
      name: 'Local Care Pharmacy',
      type: 'Independent',
      distance: '1.1 miles',
      rating: 4.6,
      address: '369 Wellness Way',
      phone: '+1 (555) 555-6666', 
      hours: 'Mon-Fri: 9AM-7PM, Sat: 9AM-5PM',
      services: ['Compounding', 'Consultation', 'Home Delivery'],
      inStock: false,
      coordinates: { lat: 40.7419, lng: -74.0132 }
    }
  ];

  const LocationCard = ({ location, type }: { location: any, type: string }) => (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{location.name}</h3>
              <p className="text-sm text-gray-600">{location.type}</p>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-medium">{location.rating}</span>
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>{location.address} • {location.distance}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{location.hours}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>{location.phone}</span>
            </div>
          </div>

          {type === 'hospitals' && (
            <div className="flex flex-wrap gap-1">
              {location.specialties.map((specialty: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {specialty}
                </Badge>
              ))}
            </div>
          )}

          {type === 'clinics' && (
            <div className="flex flex-wrap gap-1">
              {location.services.map((service: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {service}
                </Badge>
              ))}
            </div>
          )}

          {type === 'pharmacies' && (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1">
                {location.services.map((service: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={location.inStock ? 'default' : 'destructive'}
                  className={location.inStock ? 'bg-green-100 text-green-800 hover:bg-green-100' : 'bg-red-100 text-red-800 hover:bg-red-100'}
                >
                  {location.inStock ? 'Medication In Stock' : 'Check Availability'}
                </Badge>
              </div>
            </div>
          )}

          <div className="flex space-x-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Navigation className="w-3 h-3 mr-1" />
              {text.directions}
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Phone className="w-3 h-3 mr-1" />
              {text.call}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{text.title}</h1>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Route className="w-4 h-4 mr-2" />
            Route Planner
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder={text.search}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-4"
        />
      </div>

      {/* Map Placeholder */}
      <Card>
        <CardContent className="p-0">
          <div className="h-64 bg-gradient-to-br from-blue-100 to-green-100 rounded-t-lg flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
              <p className="text-lg font-medium text-gray-800">Interactive Map</p>
              <p className="text-sm text-gray-600">Google Maps integration would display here</p>
            </div>
            
            {/* Mock map markers */}
            <div className="absolute top-4 left-4 space-y-2">
              <div className="flex items-center space-x-2 bg-white rounded-full px-3 py-1 shadow">
                <Cross className="w-4 h-4 text-red-600" />
                <span className="text-sm">3 Hospitals</span>
              </div>
              <div className="flex items-center space-x-2 bg-white rounded-full px-3 py-1 shadow">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                <span className="text-sm">2 Clinics</span>
              </div>
              <div className="flex items-center space-x-2 bg-white rounded-full px-3 py-1 shadow">
                <Pill className="w-4 h-4 text-green-600" />
                <span className="text-sm">3 Pharmacies</span>
              </div>
            </div>

            {/* Transportation options */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <Button variant="outline" size="sm" className="bg-white">
                <Car className="w-3 h-3 mr-1" />
                Drive
              </Button>
              <Button variant="outline" size="sm" className="bg-white">
                <PersonStanding className="w-3 h-3 mr-1" />
                Walk
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Tabs */}
      <Tabs defaultValue="hospitals" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="hospitals" className="flex items-center space-x-2">
            <Building2 className="w-4 h-4" />
            <span>{text.hospitals}</span>
          </TabsTrigger>
          <TabsTrigger value="clinics" className="flex items-center space-x-2">
            <Stethoscope className="w-4 h-4" />
            <span>{text.clinics}</span>
          </TabsTrigger>
          <TabsTrigger value="pharmacies" className="flex items-center space-x-2">
            <Pill className="w-4 h-4" />
            <span>{text.pharmacies}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="hospitals" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hospitals.map((hospital) => (
              <LocationCard key={hospital.id} location={hospital} type="hospitals" />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="clinics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clinics.map((clinic) => (
              <LocationCard key={clinic.id} location={clinic} type="clinics" />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pharmacies" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pharmacies.map((pharmacy) => (
              <LocationCard key={pharmacy.id} location={pharmacy} type="pharmacies" />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Cross className="w-6 h-6 text-red-600" />
              <span className="text-sm">Emergency</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Pill className="w-6 h-6 text-green-600" />
              <span className="text-sm">Refill Prescription</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              <span className="text-sm">Book Appointment</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Navigation className="w-6 h-6 text-purple-600" />
              <span className="text-sm">Plan Route</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}