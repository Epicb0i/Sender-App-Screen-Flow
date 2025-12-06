import { useState } from 'react';
import { ArrowLeft, CreditCard, Building2, Wallet, Shield, CheckCircle } from 'lucide-react';
import type { LoadData, SelectedOffer } from '../App';

interface PaymentScreenProps {
  offer: SelectedOffer;
  loadData: LoadData;
  onComplete: () => void;
  onBack: () => void;
}

export function PaymentScreen({ offer, loadData, onComplete, onBack }: PaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'wallet'>('card');
  const [processing, setProcessing] = useState(false);

  const subtotal = offer.price;
  const serviceFee = Math.round(offer.price * 0.05);
  const insurance = 150;
  const total = subtotal + serviceFee + insurance;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl text-gray-900">Payment</h1>
              <p className="text-gray-600">Complete your booking</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method Selection */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CreditCard className={`w-6 h-6 ${paymentMethod === 'card' ? 'text-blue-600' : 'text-gray-600'}`} />
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">Credit / Debit Card</p>
                    <p className="text-gray-600">Pay securely with your card</p>
                  </div>
                  {paymentMethod === 'card' && (
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank')}
                  className={`w-full flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'bank'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Building2 className={`w-6 h-6 ${paymentMethod === 'bank' ? 'text-blue-600' : 'text-gray-600'}`} />
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">Bank Transfer</p>
                    <p className="text-gray-600">Direct bank account transfer</p>
                  </div>
                  {paymentMethod === 'bank' && (
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('wallet')}
                  className={`w-full flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'wallet'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Wallet className={`w-6 h-6 ${paymentMethod === 'wallet' ? 'text-blue-600' : 'text-gray-600'}`} />
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">FreightConnect Wallet</p>
                    <p className="text-gray-600">Balance: $5,240.00</p>
                  </div>
                  {paymentMethod === 'wallet' && (
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Payment Details Form */}
            {paymentMethod === 'card' && (
              <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg text-gray-900 mb-4">Card Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Card Number</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="MM/YY"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">CVV</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                >
                  {processing ? 'Processing...' : `Pay $${total.toLocaleString()}`}
                </button>
              </form>
            )}

            {paymentMethod === 'bank' && (
              <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg text-gray-900 mb-4">Bank Account Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Account Number</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Account number"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Routing Number</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Routing number"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                >
                  {processing ? 'Processing...' : `Pay $${total.toLocaleString()}`}
                </button>
              </form>
            )}

            {paymentMethod === 'wallet' && (
              <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-center py-8">
                  <Wallet className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-900 mb-2">Pay from your FreightConnect Wallet</p>
                  <p className="text-gray-600">Your wallet balance is sufficient for this payment</p>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                >
                  {processing ? 'Processing...' : `Pay $${total.toLocaleString()}`}
                </button>
              </form>
            )}

            {/* Security Info */}
            <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-4">
              <Shield className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-gray-900">Secure Payment</p>
                <p className="text-gray-600">Your payment information is encrypted and secure</p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-lg text-gray-900 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                <div>
                  <p className="text-gray-600 mb-1">Carrier</p>
                  <p className="text-gray-900">{offer.carrierName}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Route</p>
                  <p className="text-gray-900">{loadData.pickup}</p>
                  <p className="text-gray-900">→ {loadData.destination}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Cargo</p>
                  <p className="text-gray-900">{loadData.cargo}</p>
                  <p className="text-gray-600">{loadData.weight} kg</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Estimated Delivery</p>
                  <p className="text-gray-900">{offer.estimatedDays} days</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Fee</span>
                  <span className="text-gray-900">${serviceFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Insurance</span>
                  <span className="text-gray-900">${insurance.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">${total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
