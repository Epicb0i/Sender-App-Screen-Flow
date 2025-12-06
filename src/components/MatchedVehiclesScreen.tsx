import { ArrowLeft, Star, Clock, Shield, TruckIcon, CheckCircle } from 'lucide-react';
import type { LoadData, SelectedOffer } from '../App';

interface MatchedVehiclesScreenProps {
  loadData: LoadData;
  onSelectOffer: (offer: SelectedOffer) => void;
  onBack: () => void;
}

export function MatchedVehiclesScreen({ loadData, onSelectOffer, onBack }: MatchedVehiclesScreenProps) {
  const offers = [
    {
      id: '1',
      carrierName: 'TransMex Logistics',
      vehicleType: loadData.vehicleType,
      price: 2850,
      rating: 4.8,
      reviews: 156,
      estimatedDays: 3,
      verified: true,
      completedTrips: 342,
      features: ['GPS Tracking', 'Insurance Included', 'Border Clearance']
    },
    {
      id: '2',
      carrierName: 'CrossBorder Express',
      vehicleType: loadData.vehicleType,
      price: 2650,
      rating: 4.6,
      reviews: 98,
      estimatedDays: 4,
      verified: true,
      completedTrips: 187,
      features: ['GPS Tracking', 'Insurance Included']
    },
    {
      id: '3',
      carrierName: 'Pacific Freight Solutions',
      vehicleType: loadData.vehicleType,
      price: 3100,
      rating: 4.9,
      reviews: 234,
      estimatedDays: 2,
      verified: true,
      completedTrips: 521,
      features: ['GPS Tracking', 'Insurance Included', 'Border Clearance', 'Express Service']
    },
    {
      id: '4',
      carrierName: 'Reliable Cargo Co.',
      vehicleType: loadData.vehicleType,
      price: 2450,
      rating: 4.4,
      reviews: 67,
      estimatedDays: 5,
      verified: false,
      completedTrips: 89,
      features: ['GPS Tracking']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl text-gray-900">Available Carriers</h1>
              <p className="text-gray-600">{offers.length} carriers found for your route</p>
            </div>
          </div>

          {/* Trip Summary */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-gray-600 mb-1">Route</p>
                <p className="text-gray-900">{loadData.pickup} → {loadData.destination}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Cargo</p>
                <p className="text-gray-900">{loadData.cargo}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Weight</p>
                <p className="text-gray-900">{loadData.weight} kg</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Pickup Date</p>
                <p className="text-gray-900">{new Date(loadData.date).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offers List */}
      <div className="max-w-6xl mx-auto p-4 space-y-4">
        {offers.map((offer) => (
          <div key={offer.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-blue-100 rounded-lg p-3">
                    <TruckIcon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg text-gray-900">{offer.carrierName}</h3>
                      {offer.verified && (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{offer.rating}</span>
                        <span className="text-gray-400">({offer.reviews} reviews)</span>
                      </div>
                      <span>•</span>
                      <span>{offer.completedTrips} completed trips</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {offer.features.map((feature, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-gray-600 pl-14">
                  <div className="flex items-center gap-2">
                    <TruckIcon className="w-4 h-4" />
                    <span>{offer.vehicleType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{offer.estimatedDays} days estimated</span>
                  </div>
                </div>
              </div>

              <div className="lg:text-right lg:border-l lg:border-gray-200 lg:pl-6">
                <p className="text-gray-600 mb-1">Total Price</p>
                <p className="text-3xl text-gray-900 mb-3">${offer.price.toLocaleString()}</p>
                <button
                  onClick={() => onSelectOffer(offer)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors w-full lg:w-auto"
                >
                  Select Carrier
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
