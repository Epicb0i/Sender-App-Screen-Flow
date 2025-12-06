import { ArrowLeft, CreditCard, Download, Search, Filter, DollarSign, TrendingUp, Calendar } from 'lucide-react';

interface PaymentsScreenProps {
  onBack: () => void;
}

export function PaymentsScreen({ onBack }: PaymentsScreenProps) {
  const transactions = [
    {
      id: 'PAY-8392',
      tripId: 'TRP-8392',
      date: 'Dec 4, 2025',
      description: 'Los Angeles → Mexico City',
      amount: 3143,
      status: 'Completed',
      method: 'Credit Card',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 'PAY-8301',
      tripId: 'TRP-8301',
      date: 'Dec 3, 2025',
      description: 'Toronto → New York',
      amount: 2890,
      status: 'Completed',
      method: 'Wallet',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 'PAY-8256',
      tripId: 'TRP-8256',
      date: 'Dec 2, 2025',
      description: 'Vancouver → Seattle',
      amount: 1950,
      status: 'Completed',
      method: 'Bank Transfer',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 'PAY-8187',
      tripId: 'TRP-8187',
      date: 'Nov 30, 2025',
      description: 'Chicago → Toronto',
      amount: 2450,
      status: 'Completed',
      method: 'Credit Card',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 'PAY-8123',
      tripId: 'TRP-8123',
      date: 'Nov 27, 2025',
      description: 'San Diego → Tijuana',
      amount: 1250,
      status: 'Completed',
      method: 'Wallet',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 'PAY-8089',
      tripId: 'TRP-8089',
      date: 'Nov 24, 2025',
      description: 'Montreal → Boston',
      amount: 3120,
      status: 'Completed',
      method: 'Credit Card',
      statusColor: 'bg-green-100 text-green-700'
    }
  ];

  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const thisMonth = transactions.filter(t => t.date.includes('Dec')).reduce((sum, t) => sum + t.amount, 0);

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
              <h1 className="text-xl text-gray-900">Payments</h1>
              <p className="text-gray-600">Transaction history and payment methods</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>

          {/* Search and Filter */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by payment ID, trip ID, or description..."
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

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-600">Total Spent</p>
                  <DollarSign className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-2xl text-gray-900">${totalSpent.toLocaleString()}</p>
                <p className="text-gray-600 mt-1">All time</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-600">This Month</p>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-2xl text-gray-900">${thisMonth.toLocaleString()}</p>
                <p className="text-green-600 mt-1">+24% from last month</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-600">Transactions</p>
                  <Calendar className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-2xl text-gray-900">{transactions.length}</p>
                <p className="text-gray-600 mt-1">Last 30 days</p>
              </div>
            </div>

            {/* Transaction List */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg text-gray-900">Transaction History</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-lg p-2">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-gray-900 mb-1">{transaction.description}</p>
                          <div className="flex items-center gap-3 text-gray-600">
                            <span>{transaction.id}</span>
                            <span>•</span>
                            <span>Trip: {transaction.tripId}</span>
                            <span>•</span>
                            <span>{transaction.method}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg text-gray-900 mb-1">
                          ${transaction.amount.toLocaleString()}
                        </p>
                        <span className={`inline-block px-3 py-1 rounded-full ${transaction.statusColor}`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-gray-600">
                      <span>{transaction.date}</span>
                      <button className="text-blue-600 hover:text-blue-700">
                        Download Receipt
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Methods */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg text-gray-900">Payment Methods</h2>
                <button className="text-blue-600 hover:text-blue-700">
                  Add New
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <CreditCard className="w-5 h-5 text-gray-600" />
                  <div className="flex-1">
                    <p className="text-gray-900">•••• 4242</p>
                    <p className="text-gray-600">Visa - Expires 12/26</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                    Default
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <CreditCard className="w-5 h-5 text-gray-600" />
                  <div className="flex-1">
                    <p className="text-gray-900">•••• 8888</p>
                    <p className="text-gray-600">Mastercard - Expires 09/27</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Wallet Balance */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-sm p-6 text-white">
              <p className="text-blue-100 mb-2">FreightConnect Wallet</p>
              <p className="text-3xl mb-4">$5,240.00</p>
              <div className="flex gap-2">
                <button className="flex-1 bg-white text-blue-600 py-2 rounded-lg hover:bg-blue-50">
                  Add Funds
                </button>
                <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-400">
                  Withdraw
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  View Invoices
                </button>
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Payment Settings
                </button>
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Tax Documents
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
