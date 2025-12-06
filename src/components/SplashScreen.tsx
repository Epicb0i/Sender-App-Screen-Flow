import { useEffect } from 'react';
import { Truck } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-full p-6">
            <Truck className="w-16 h-16 text-blue-600" />
          </div>
        </div>
        <h1 className="text-white text-4xl mb-2">FreightConnect</h1>
        <p className="text-blue-200">Cross-Border Logistics Made Easy</p>
      </div>
    </div>
  );
}
