import { ArrowLeft, FileText, Download, Package, MapPin, DollarSign, User, TruckIcon, Calendar, Clock } from 'lucide-react';

interface TripDetailScreenProps {
  tripId: string;
  onBack: () => void;
}

export function TripDetailScreen({ tripId, onBack }: TripDetailScreenProps) {
  const trip = {
    id: tripId,
    status: 'In Transit',
    createdDate: 'Dec 4, 2025',
    pickupDate: 'Dec 5, 2025',
    expectedDelivery: 'Dec 8, 2025',
    cargo: {
      type: 'Electronics',
      weight: '850 kg',
      description: 'Consumer electronics - Laptops and tablets',
      value: '$45,000'
    },
    route: {
      pickup: {
        address: '1234 Commerce St, Los Angeles, CA 90015',
        contact: 'John Smith',
        phone: '+1 323 555 0123',
        completed: 'Dec 5, 2025 09:30 AM'
      },
      destination: {
        address: 'Av. Insurgentes Sur 1602, Mexico City, CDMX 03940',
        contact: 'Maria Garcia',
        phone: '+52 55 1234 5678',
        expected: 'Dec 8, 2025'
      }
    },
    carrier: {
      name: 'TransMex Logistics',
      driver: 'Carlos Rodriguez',
      phone: '+52 664 123 4567',
      vehicle: 'Semi Trailer - TML-5643',
      license: 'TMX-2024-8392'
    },
    payment: {
      subtotal: 2850,
      serviceFee: 143,
      insurance: 150,
      total: 3143,
      status: 'Paid',
      method: 'Credit Card',
      date: 'Dec 4, 2025'
    },
    documents: [
      { name: 'Bill of Lading', type: 'PDF', size: '234 KB', uploaded: 'Dec 5, 2025' },
      { name: 'Customs Declaration', type: 'PDF', size: '189 KB', uploaded: 'Dec 5, 2025' },
      { name: 'Insurance Certificate', type: 'PDF', size: '156 KB', uploaded: 'Dec 4, 2025' },
      { name: 'Packing List', type: 'PDF', size: '98 KB', uploaded: 'Dec 5, 2025' },
      { name: 'Commercial Invoice', type: 'PDF', size: '145 KB', uploaded: 'Dec 4, 2025' }
    ],
    history: [
      { date: 'Dec 6, 2025 10:45 AM', event: 'Border Crossing', description: 'Customs clearance in progress at Tijuana' },
      { date: 'Dec 5, 2025 02:15 PM', event: 'Checkpoint Passed', description: 'Vehicle passed checkpoint in San Diego' },
      { date: 'Dec 5, 2025 09:30 AM', event: 'Pickup Completed', description: 'Cargo picked up from Los Angeles facility' },
      { date: 'Dec 4, 2025 11:20 AM', event: 'Carrier Assigned', description: 'TransMex Logistics assigned to shipment' },
      { date: 'Dec 4, 2025 10:15 AM', event: 'Payment Confirmed', description: 'Payment of $3,143 confirmed' },
      { date: 'Dec 4, 2025 09:45 AM', event: 'Booking Created', description: 'Shipment booking created' }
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
              <h1 className="text-xl text-gray-900">Trip Details</h1>
              <p className="text-gray-600">Trip ID: {trip.id}</p>
            </div>
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
              {trip.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-gray-600">Created</p>
                <p className="text-gray-900">{trip.createdDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
              <Clock className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-gray-600">Pickup</p>
                <p className="text-gray-900">{trip.pickupDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-gray-600">Est. Delivery</p>
                <p className="text-gray-900">{trip.expectedDelivery}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cargo Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg text-gray-900">Cargo Information</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 mb-1">Type</p>
                  <p className="text-gray-900">{trip.cargo.type}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Weight</p>
                  <p className="text-gray-900">{trip.cargo.weight}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-600 mb-1">Description</p>
                  <p className="text-gray-900">{trip.cargo.description}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Declared Value</p>
                  <p className="text-gray-900">{trip.cargo.value}</p>
                </div>
              </div>
            </div>

            {/* Route Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg text-gray-900">Route Information</h2>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="bg-green-600 rounded-full p-2">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-0.5 h-full bg-gray-300 my-2" />
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-gray-900 mb-2">Pickup Location</p>
                    <p className="text-gray-600">{trip.route.pickup.address}</p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-gray-600">Contact</p>
                        <p className="text-gray-900">{trip.route.pickup.contact}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Phone</p>
                        <p className="text-gray-900">{trip.route.pickup.phone}</p>
                      </div>
                    </div>
                    <p className="text-green-600 mt-2">✓ Completed: {trip.route.pickup.completed}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="bg-blue-600 rounded-full p-2">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 mb-2">Destination</p>
                    <p className="text-gray-600">{trip.route.destination.address}</p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-gray-600">Contact</p>
                        <p className="text-gray-900">{trip.route.destination.contact}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Phone</p>
                        <p className="text-gray-900">{trip.route.destination.phone}</p>
                      </div>
                    </div>
                    <p className="text-blue-600 mt-2">Expected: {trip.route.destination.expected}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <h2 className="text-lg text-gray-900">Documents</h2>
                </div>
                <button className="text-blue-600 hover:text-blue-700">
                  Download All
                </button>
              </div>
              <div className="space-y-2">
                {trip.documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-gray-900">{doc.name}</p>
                        <p className="text-gray-600">{doc.type} • {doc.size} • {doc.uploaded}</p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <Download className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity History */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Activity History</h2>
              <div className="space-y-4">
                {trip.history.map((item, index) => (
                  <div key={index} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                    <div className="bg-gray-100 rounded-lg p-2 h-fit">
                      <Clock className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <p className="text-gray-900">{item.event}</p>
                        <p className="text-gray-600">{item.date}</p>
                      </div>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Carrier Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <TruckIcon className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg text-gray-900">Carrier Info</h2>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-600 mb-1">Company</p>
                  <p className="text-gray-900">{trip.carrier.name}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">License</p>
                  <p className="text-gray-900">{trip.carrier.license}</p>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-gray-600 mb-1">Driver</p>
                  <p className="text-gray-900">{trip.carrier.driver}</p>
                  <p className="text-gray-600">{trip.carrier.phone}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Vehicle</p>
                  <p className="text-gray-900">{trip.carrier.vehicle}</p>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg text-gray-900">Payment</h2>
              </div>
              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">${trip.payment.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Fee</span>
                  <span className="text-gray-900">${trip.payment.serviceFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Insurance</span>
                  <span className="text-gray-900">${trip.payment.insurance.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-900">Total</span>
                <span className="text-xl text-gray-900">${trip.payment.total.toLocaleString()}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                    {trip.payment.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Method</span>
                  <span className="text-gray-900">{trip.payment.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="text-gray-900">{trip.payment.date}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Actions</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Download Invoice
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Contact Support
                </button>
                <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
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
