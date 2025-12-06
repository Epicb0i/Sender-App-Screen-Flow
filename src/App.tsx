import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { KYCScreen } from './components/KYCScreen';
import { Dashboard } from './components/Dashboard';
import { PostLoadScreen } from './components/PostLoadScreen';
import { MatchedVehiclesScreen } from './components/MatchedVehiclesScreen';
import { PaymentScreen } from './components/PaymentScreen';
import { TripTrackingScreen } from './components/TripTrackingScreen';
import { TripDetailScreen } from './components/TripDetailScreen';
import { MyTripsScreen } from './components/MyTripsScreen';
import { PaymentsScreen } from './components/PaymentsScreen';
import { SupportScreen } from './components/SupportScreen';

export type Screen = 
  | 'splash' 
  | 'login' 
  | 'onboarding' 
  | 'kyc' 
  | 'dashboard' 
  | 'post-load' 
  | 'matched-vehicles' 
  | 'payment' 
  | 'trip-tracking' 
  | 'trip-detail'
  | 'my-trips'
  | 'payments'
  | 'support';

export interface LoadData {
  cargo: string;
  weight: string;
  pickup: string;
  destination: string;
  vehicleType: string;
  date: string;
}

export interface SelectedOffer {
  id: string;
  carrierName: string;
  vehicleType: string;
  price: number;
  rating: number;
  estimatedDays: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [loadData, setLoadData] = useState<LoadData | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<SelectedOffer | null>(null);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLoadSubmit = (data: LoadData) => {
    setLoadData(data);
    navigate('matched-vehicles');
  };

  const handleOfferSelect = (offer: SelectedOffer) => {
    setSelectedOffer(offer);
    navigate('payment');
  };

  const handlePaymentComplete = () => {
    navigate('trip-tracking');
  };

  const handleViewTripDetail = (tripId: string) => {
    setSelectedTripId(tripId);
    navigate('trip-detail');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen === 'splash' && <SplashScreen onComplete={() => navigate('login')} />}
      {currentScreen === 'login' && <LoginScreen onLogin={() => navigate('onboarding')} />}
      {currentScreen === 'onboarding' && <OnboardingScreen onComplete={() => navigate('kyc')} />}
      {currentScreen === 'kyc' && <KYCScreen onComplete={() => navigate('dashboard')} />}
      {currentScreen === 'dashboard' && <Dashboard onNavigate={navigate} />}
      {currentScreen === 'post-load' && <PostLoadScreen onSubmit={handleLoadSubmit} onBack={() => navigate('dashboard')} />}
      {currentScreen === 'matched-vehicles' && loadData && (
        <MatchedVehiclesScreen 
          loadData={loadData} 
          onSelectOffer={handleOfferSelect}
          onBack={() => navigate('post-load')}
        />
      )}
      {currentScreen === 'payment' && selectedOffer && loadData && (
        <PaymentScreen 
          offer={selectedOffer}
          loadData={loadData}
          onComplete={handlePaymentComplete}
          onBack={() => navigate('matched-vehicles')}
        />
      )}
      {currentScreen === 'trip-tracking' && (
        <TripTrackingScreen 
          onViewDetail={handleViewTripDetail}
          onBack={() => navigate('dashboard')}
        />
      )}
      {currentScreen === 'trip-detail' && selectedTripId && (
        <TripDetailScreen 
          tripId={selectedTripId}
          onBack={() => navigate('my-trips')}
        />
      )}
      {currentScreen === 'my-trips' && (
        <MyTripsScreen 
          onViewDetail={handleViewTripDetail}
          onBack={() => navigate('dashboard')}
        />
      )}
      {currentScreen === 'payments' && (
        <PaymentsScreen onBack={() => navigate('dashboard')} />
      )}
      {currentScreen === 'support' && (
        <SupportScreen onBack={() => navigate('dashboard')} />
      )}
    </div>
  );
}
