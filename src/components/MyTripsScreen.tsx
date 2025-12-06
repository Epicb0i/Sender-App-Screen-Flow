import { ArrowLeft, TruckIcon, Search, Filter } from 'lucide-react';

interface MyTripsScreenProps {
  onViewDetail: (tripId: string) => void;
  onBack: () => void;
}

export function MyTripsScreen({ onViewDetail, onBack }: MyTripsScreenProps) {
  const trips = [
    {
      id: 'TRP-8392',
      route: 'Los Angeles, CA → Mexico City, CDMX',
      cargo: 'Electronics',
      status: 'In Transit',
      statusColor: 'bg-blue-100 text-blue-700',
      progress: 65,
      carrier: 'TransMex Logistics',
      pickupDate: 'Dec 5, 2025',
      expectedDelivery: 'Dec 8, 2025',
      amount: '$3,143'
    },
    {
      id: 'TRP-8301',
      route: 'Toronto, ON → New York, NY',
      cargo: 'Furniture',
      status: 'At Border',
      statusColor: 'bg-yellow-100 text-yellow-700',
      progress: 45,
      carrier: 'CrossBorder Express',
      pickupDate: 'Dec 4, 2025',
      expectedDelivery: 'Dec 7, 2025',
      amount: '$2,890'
    },
    {
      id: 'TRP-8256',
      route: 'Vancouver, BC → Seattle, WA',
      cargo: 'Food Products',
      status: 'Pickup',
      statusColor: 'bg-purple-100 text-purple-700',
      progress: 20,
      carrier: 'Pacific Freight',
      pickupDate: 'Dec 6, 2025',
      expectedDelivery: 'Dec 9, 2025',
      amount: '$1,950'
    },
    {
      id: 'TRP-8187',
      route: 'Chicago, IL → Toronto, ON',
      cargo: 'Automotive Parts',
      status: 'Delivered',
      statusColor: 'bg-green-100 text-green-700',
      progress: 100,
      carrier: 'Reliable Cargo Co.',
      pickupDate: 'Dec 1, 2025',
      expectedDelivery: 'Dec 3, 2025',
      amount: '$2,450'
    },
    {
      id: 'TRP-8123',
      route: 'San Diego, CA → Tijuana, BC',
      cargo: 'Medical Supplies',
      status: 'Delivered',
      statusColor: 'bg-green-100 text-green-700',
      progress: 100,
      carrier: 'MedTrans Logistics',
      pickupDate: 'Nov 28, 2025',
      expectedDelivery: 'Nov 29, 2025',
      amount: '$1,250'
    },
    {
      id: 'TRP-8089',
      route: 'Montreal, QC → Boston, MA',
      cargo: 'Textiles',
      status: 'Delivered',
      statusColor: 'bg-green-100 text-green-700',
      progress: 100,
      carrier: 'Northeast Transport',
      pickupDate: 'Nov 25, 2025',
      expectedDelivery: 'Nov 27, 2025',
      amount: '$3,120'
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
            <div className="flex-1">
              <h1 className="text-xl text-gray-900">My Trips</h1>
              <p className="text-gray-600">{trips.length} total shipments</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search trips by ID, route, or cargo..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-5 h-5 text-gray-600" />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Trips List */}
      <div className="max-w-6xl mx-auto p-4">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 mb-1">Active</p>
            <p className="text-2xl text-gray-900">3</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 mb-1">In Transit</p>
            <p className="text-2xl text-gray-900">1</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 mb-1">Delivered</p>
            <p className="text-2xl text-gray-900">3</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 mb-1">This Month</p>
            <p className="text-2xl text-gray-900">6</p>
          </div>
        </div>

        {/* Trips */}
        <div className="space-y-4">
          {trips.map((trip) => (
            <div
              key={trip.id}
              onClick={() => onViewDetail(trip.id)}
              className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 rounded-lg p-3">
                    <TruckIcon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-lg text-gray-900">{trip.id}</p>
                      <span className={`px-3 py-1 rounded-full ${trip.statusColor}`}>
                        {trip.status}
                      </span>
                    </div>
                    <p className="text-gray-900">{trip.route}</p>
                    <p className="text-gray-600">{trip.carrier}</p>
                  </div>
                </div>
                <div className="text-right lg:border-l lg:border-gray-200 lg:pl-6">
                  <p className="text-2xl text-gray-900 mb-1">{trip.amount}</p>
                  <p className="text-gray-600">Total Cost</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-gray-600 mb-1">Cargo</p>
                  <p className="text-gray-900">{trip.cargo}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Pickup Date</p>
                  <p className="text-gray-900">{trip.pickupDate}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Expected Delivery</p>
                  <p className="text-gray-900">{trip.expectedDelivery}</p>
                </div>
              </div>

              {trip.progress < 100 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-600">Progress</p>
                    <p className="text-gray-900">{trip.progress}%</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${trip.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
