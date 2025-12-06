import { useState } from 'react';
import { Truck, Search, CreditCard, CheckCircle2 } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: Truck,
    title: 'Post Your Loads',
    description: 'Easily create and post your cargo shipment details with just a few clicks'
  },
  {
    icon: Search,
    title: 'Find Best Carriers',
    description: 'Get matched with verified carriers and compare competitive quotes instantly'
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Make safe transactions with our integrated payment system'
  },
  {
    icon: CheckCircle2,
    title: 'Track Shipments',
    description: 'Monitor your cargo in real-time from pickup to delivery across borders'
  }
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col">
      <div className="p-4 flex justify-end">
        <button
          onClick={handleSkip}
          className="text-white px-4 py-2"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="bg-white rounded-full p-8 mb-8">
          <CurrentIcon className="w-20 h-20 text-blue-600" />
        </div>

        <h2 className="text-white text-3xl text-center mb-4">
          {slides[currentSlide].title}
        </h2>

        <p className="text-blue-100 text-center max-w-md mb-12">
          {slides[currentSlide].description}
        </p>

        <div className="flex gap-2 mb-12">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-blue-300 w-2'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-white text-blue-600 px-12 py-3 rounded-lg hover:bg-blue-50 transition-colors"
        >
          {currentSlide < slides.length - 1 ? 'Next' : 'Get Started'}
        </button>
      </div>
    </div>
  );
}
