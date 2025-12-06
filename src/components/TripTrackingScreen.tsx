import { ArrowLeft, MapPin, CheckCircle, Clock, TruckIcon, Package, Phone, MessageCircle } from 'lucide-react';

interface TripTrackingScreenProps {
  onViewDetail: (tripId: string) => void;
  onBack: () => void;
}

export function TripTrackingScreen({ onViewDetail, onBack }: TripTrackingScreenProps) {
  const tripData = {
    id: 'TRP-8392',
    status: 'In Transit',
    currentLocation: 'Border Crossing - Tijuana',
    estimatedArrival: 'Dec 8, 2025',
    carrier: 'TransMex Logistics',
    driver: 'Carlos Rodriguez',
    driverPhone: '+52 664 123 4567',
    vehicleNumber: 'TML-5643',
    route: {
      pickup: 'Los Angeles, CA, USA',
      destination: 'Mexico City, CDMX, Mexico'
    },
    timeline: [
      {
        status: 'Pickup',
        location: 'Los Angeles, CA',
        date: 'Dec 5, 2025 - 09:30 AM',
        completed: true,
        description: 'Cargo picked up successfully'
      },
      {
        status: 'In Transit',
        location: 'San Diego, CA',
        date: 'Dec 5, 2025 - 02:15 PM',
        completed: true,
        description: 'Checkpoint passed'
      },
      {
        status: 'Border Crossing',
        location: 'Tijuana Border',
        date: 'Dec 6, 2025 - 10:45 AM',
        completed: true,
        description: 'Customs clearance in progress'
      },
      {
        status: 'In Transit',
        location: 'En route to Mexico City',
        date: 'Expected: Dec 7, 2025',
        completed: false,
        description: 'Transit to destination'
      },
      {
        status: 'Delivery',
        location: 'Mexico City, CDMX',
        date: 'Expected: Dec 8, 2025',
        completed: false,
        description: 'Final delivery'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl text-gray-900">Track Shipment</h1>
              <p className="text-gray-600">Trip ID: {tripData.id}</p>
            </div>
            <button
              onClick={() => onViewDetail(tripData.id)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              View Details
            </button>
          </div>

          <div className="bg-green-50 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-600 rounded-full p-2">
                <TruckIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-gray-900">{tripData.status}</p>
                <p className="text-gray-600">{tripData.currentLocation}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-600">ETA</p>
              <p className="text-gray-900">{tripData.estimatedArrival}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Placeholder */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Mock Map */}
              <div className="relative bg-gradient-to-br from-blue-100 to-green-100 h-96 flex items-center justify-center">
                <div className="absolute inset-0" style={{
                  backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 40px)`
                }} />
                
                {/* Route Line */}
                <svg className="absolute inset-0 w-full h-full">
                  <path
                    d="M 100 300 Q 200 200, 300 250 T 500 200"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="10,5"
                  />
                </svg>

                {/* Location Markers */}
                <div className="absolute top-20 left-20 flex flex-col items-center">
                  <div className="bg-green-600 rounded-full p-3 shadow-lg">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="bg-white rounded px-2 py-1 mt-2 shadow">
                    <p className="text-gray-900">Pickup</p>
                  </div>
                </div>

                <div className="absolute top-32 left-1/2 flex flex-col items-center animate-pulse">
                  <div className="bg-blue-600 rounded-full p-3 shadow-lg">
                    <TruckIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="bg-white rounded px-2 py-1 mt-2 shadow">
                    <p className="text-gray-900">Current</p>
                  </div>
                </div>

                <div className="absolute bottom-20 right-20 flex flex-col items-center">
                  <div className="bg-gray-300 rounded-full p-3 shadow-lg">
                    <MapPin className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="bg-white rounded px-2 py-1 mt-2 shadow">
                    <p className="text-gray-900">Destination</p>
                  </div>
                </div>
              </div>

              {/* Route Info */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-gray-900">{tripData.route.pickup}</p>
                      <p className="text-gray-600">Origin</p>
                    </div>
                  </div>
                  <div className="flex-1 mx-4 border-t-2 border-dashed border-gray-300" />
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div className="text-right">
                      <p className="text-gray-900">{tripData.route.destination}</p>
                      <p className="text-gray-600">Destination</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-6">Shipment Timeline</h2>
              <div className="space-y-6">
                {tripData.timeline.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`rounded-full p-2 ${
                        item.completed 
                          ? 'bg-green-600' 
                          : 'bg-gray-300'
                      }`}>
                        {item.completed ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <Clock className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                      {index < tripData.timeline.length - 1 && (
                        <div className={`w-0.5 h-16 ${
                          item.completed ? 'bg-green-600' : 'bg-gray-300'
                        }`} />
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className={`text-lg mb-1 ${
                        item.completed ? 'text-gray-900' : 'text-gray-600'
                      }`}>
                        {item.status}
                      </p>
                      <p className="text-gray-600">{item.location}</p>
                      <p className="text-gray-500">{item.date}</p>
                      {item.description && (
                        <p className="text-gray-600 mt-2">{item.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Carrier Info */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Carrier Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-600 mb-1">Company</p>
                  <p className="text-gray-900">{tripData.carrier}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Driver</p>
                  <p className="text-gray-900">{tripData.driver}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Vehicle</p>
                  <p className="text-gray-900">{tripData.vehicleNumber}</p>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 mb-2">
                    <Phone className="w-5 h-5" />
                    Call Driver
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50">
                    <MessageCircle className="w-5 h-5" />
                    Message
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button
                  onClick={() => onViewDetail(tripData.id)}
                  className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  View Trip Details
                </button>
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Download Documents
                </button>
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Report Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
