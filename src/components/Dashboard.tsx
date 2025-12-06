import { Package, TruckIcon, CreditCard, MessageCircle, Plus, Clock, CheckCircle, AlertCircle, Bell, User } from 'lucide-react';
import type { Screen } from '../App';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Active Trips', value: '8', icon: TruckIcon, color: 'bg-blue-100 text-blue-600' },
    { label: 'Pending Quotes', value: '3', icon: Clock, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Completed', value: '45', icon: CheckCircle, color: 'bg-green-100 text-green-600' },
    { label: 'Total Spent', value: '$127k', icon: CreditCard, color: 'bg-purple-100 text-purple-600' }
  ];

  const recentTrips = [
    {
      id: 'TRP-001',
      route: 'Los Angeles → Mexico City',
      status: 'In Transit',
      progress: 65,
      carrier: 'TransMex Logistics',
      eta: '2 days'
    },
    {
      id: 'TRP-002',
      route: 'Toronto → New York',
      status: 'At Border',
      progress: 45,
      carrier: 'CrossBorder Express',
      eta: '1 day'
    },
    {
      id: 'TRP-003',
      route: 'Vancouver → Seattle',
      status: 'Pickup',
      progress: 20,
      carrier: 'Pacific Freight',
      eta: '3 days'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 rounded-lg p-2">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-gray-900">FreightConnect</h1>
              <p className="text-gray-500">Welcome back, John</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <User className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} rounded-lg p-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('post-load')}
            className="bg-blue-600 text-white rounded-lg p-6 shadow-sm hover:bg-blue-700 transition-colors flex flex-col items-center gap-3"
          >
            <div className="bg-blue-500 rounded-full p-3">
              <Plus className="w-8 h-8" />
            </div>
            <span className="text-lg">Post Load</span>
          </button>

          <button
            onClick={() => onNavigate('my-trips')}
            className="bg-white text-gray-900 rounded-lg p-6 shadow-sm hover:bg-gray-50 transition-colors flex flex-col items-center gap-3"
          >
            <div className="bg-gray-100 rounded-full p-3">
              <TruckIcon className="w-8 h-8 text-gray-700" />
            </div>
            <span className="text-lg">My Trips</span>
          </button>

          <button
            onClick={() => onNavigate('payments')}
            className="bg-white text-gray-900 rounded-lg p-6 shadow-sm hover:bg-gray-50 transition-colors flex flex-col items-center gap-3"
          >
            <div className="bg-gray-100 rounded-full p-3">
              <CreditCard className="w-8 h-8 text-gray-700" />
            </div>
            <span className="text-lg">Payments</span>
          </button>

          <button
            onClick={() => onNavigate('support')}
            className="bg-white text-gray-900 rounded-lg p-6 shadow-sm hover:bg-gray-50 transition-colors flex flex-col items-center gap-3"
          >
            <div className="bg-gray-100 rounded-full p-3">
              <MessageCircle className="w-8 h-8 text-gray-700" />
            </div>
            <span className="text-lg">Support</span>
          </button>
        </div>

        {/* Recent Trips */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl text-gray-900">Recent Trips</h2>
              <button
                onClick={() => onNavigate('my-trips')}
                className="text-blue-600 hover:text-blue-700"
              >
                View All
              </button>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {recentTrips.map((trip) => (
              <div key={trip.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-gray-900 mb-1">{trip.route}</p>
                    <p className="text-gray-600">{trip.id} • {trip.carrier}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full mb-1">
                      {trip.status}
                    </span>
                    <p className="text-gray-600">ETA: {trip.eta}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${trip.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
