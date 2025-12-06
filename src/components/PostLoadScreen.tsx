import { useState } from 'react';
import { ArrowLeft, Package, MapPin, Calendar, Truck, Weight } from 'lucide-react';
import type { LoadData } from '../App';

interface PostLoadScreenProps {
  onSubmit: (data: LoadData) => void;
  onBack: () => void;
}

export function PostLoadScreen({ onSubmit, onBack }: PostLoadScreenProps) {
  const [formData, setFormData] = useState<LoadData>({
    cargo: '',
    weight: '',
    pickup: '',
    destination: '',
    vehicleType: '',
    date: ''
  });

  const handleChange = (field: keyof LoadData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl text-gray-900">Post a Load</h1>
              <p className="text-gray-600">Fill in your shipment details</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
          <div className="space-y-6">
            {/* Cargo Details */}
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-2">
                <Package className="w-5 h-5 text-gray-600" />
                Cargo Type *
              </label>
              <input
                type="text"
                value={formData.cargo}
                onChange={(e) => handleChange('cargo', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Electronics, Furniture, Food Products"
                required
              />
            </div>

            {/* Weight */}
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-2">
                <Weight className="w-5 h-5 text-gray-600" />
                Weight (kg) *
              </label>
              <input
                type="text"
                value={formData.weight}
                onChange={(e) => handleChange('weight', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 500, 1000, 5000"
                required
              />
            </div>

            {/* Pickup Location */}
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-2">
                <MapPin className="w-5 h-5 text-gray-600" />
                Pickup Location *
              </label>
              <input
                type="text"
                value={formData.pickup}
                onChange={(e) => handleChange('pickup', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="City, State/Province, Country"
                required
              />
            </div>

            {/* Destination */}
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Destination *
              </label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => handleChange('destination', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="City, State/Province, Country"
                required
              />
            </div>

            {/* Vehicle Type */}
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-2">
                <Truck className="w-5 h-5 text-gray-600" />
                Vehicle Type *
              </label>
              <select
                value={formData.vehicleType}
                onChange={(e) => handleChange('vehicleType', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select vehicle type</option>
                <option value="Pickup Truck">Pickup Truck</option>
                <option value="Box Truck">Box Truck</option>
                <option value="Flatbed">Flatbed</option>
                <option value="Refrigerated">Refrigerated Truck</option>
                <option value="Semi Trailer">Semi Trailer</option>
                <option value="Container">Container (20ft/40ft)</option>
              </select>
            </div>

            {/* Pickup Date */}
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-2">
                <Calendar className="w-5 h-5 text-gray-600" />
                Preferred Pickup Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Additional Info */}
            <div>
              <label className="block text-gray-900 mb-2">
                Additional Information (Optional)
              </label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                placeholder="Special handling requirements, hazmat info, insurance needs, etc."
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Find Carriers
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
