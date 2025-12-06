import { ArrowLeft, MessageCircle, Phone, Mail, HelpCircle, FileText, Send } from 'lucide-react';
import { useState } from 'react';

interface SupportScreenProps {
  onBack: () => void;
}

export function SupportScreen({ onBack }: SupportScreenProps) {
  const [message, setMessage] = useState('');

  const faqs = [
    {
      question: 'How do I track my shipment?',
      answer: 'You can track your shipment from the My Trips section. Click on any active trip to view real-time tracking information.'
    },
    {
      question: 'What documents do I need for cross-border shipping?',
      answer: 'Typically you need: Bill of Lading, Commercial Invoice, Packing List, and Customs Declaration. Our carriers will help prepare these documents.'
    },
    {
      question: 'How are shipping costs calculated?',
      answer: 'Costs are based on cargo weight, route distance, vehicle type, and service level. You\'ll see a detailed breakdown before confirming any booking.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept credit/debit cards, bank transfers, and FreightConnect Wallet payments. All transactions are secure and encrypted.'
    },
    {
      question: 'What if my shipment is delayed?',
      answer: 'Contact your assigned carrier immediately. You can also report issues through our platform, and our support team will assist in resolving the delay.'
    },
    {
      question: 'Is insurance included in the shipping cost?',
      answer: 'Basic insurance is included. You can purchase additional coverage during the booking process for high-value cargo.'
    }
  ];

  const tickets = [
    {
      id: 'SUP-2431',
      subject: 'Delayed shipment at border',
      status: 'In Progress',
      date: 'Dec 5, 2025',
      statusColor: 'bg-yellow-100 text-yellow-700'
    },
    {
      id: 'SUP-2398',
      subject: 'Document verification issue',
      status: 'Resolved',
      date: 'Dec 2, 2025',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 'SUP-2356',
      subject: 'Payment refund request',
      status: 'Resolved',
      date: 'Nov 28, 2025',
      statusColor: 'bg-green-100 text-green-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl text-gray-900">Support Center</h1>
              <p className="text-gray-600">We're here to help</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="bg-blue-100 rounded-full p-3 w-fit mx-auto mb-3">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-gray-900 mb-1">Call Us</p>
                <p className="text-gray-600">+1 (800) 123-4567</p>
              </button>

              <button className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="bg-green-100 rounded-full p-3 w-fit mx-auto mb-3">
                  <Mail className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-gray-900 mb-1">Email Us</p>
                <p className="text-gray-600">support@freight.com</p>
              </button>

              <button className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="bg-purple-100 rounded-full p-3 w-fit mx-auto mb-3">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-gray-900 mb-1">Live Chat</p>
                <p className="text-gray-600">Available 24/7</p>
              </button>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Send us a message</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select a topic</option>
                    <option value="shipment">Shipment Issue</option>
                    <option value="payment">Payment Question</option>
                    <option value="account">Account Support</option>
                    <option value="technical">Technical Problem</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Trip ID (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., TRP-8392"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your issue or question..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>

            {/* FAQs */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="group">
                    <summary className="flex items-center justify-between cursor-pointer p-4 bg-gray-50 rounded-lg hover:bg-gray-100">
                      <span className="text-gray-900">{faq.question}</span>
                      <span className="text-gray-400 group-open:rotate-180 transition-transform">
                        ▼
                      </span>
                    </summary>
                    <div className="p-4 text-gray-600">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Support Hours */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg text-gray-900 mb-4">Support Hours</h2>
              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Phone Support</span>
                  <span className="text-gray-900">24/7</span>
                </div>
                <div className="flex justify-between">
                  <span>Live Chat</span>
                  <span className="text-gray-900">24/7</span>
                </div>
                <div className="flex justify-between">
                  <span>Email Support</span>
                  <span className="text-gray-900">{'<'} 24h</span>
                </div>
              </div>
            </div>

            {/* My Support Tickets */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg text-gray-900">My Tickets</h2>
                <button className="text-blue-600 hover:text-blue-700">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-gray-900">{ticket.subject}</p>
                        <p className="text-gray-600">{ticket.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full ${ticket.statusColor}`}>
                        {ticket.status}
                      </span>
                      <span className="text-gray-600">{ticket.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg text-gray-900">Resources</h2>
              </div>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  User Guide
                </button>
                <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Shipping Guidelines
                </button>
                <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Terms of Service
                </button>
                <button className="w-full text-left px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}