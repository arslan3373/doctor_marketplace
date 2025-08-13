import React, { useState } from 'react';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { AuthModal } from './components/Auth/AuthModal';
import { Hero } from './components/Home/Hero';
import { Specializations } from './components/Home/Specializations';
import { FeaturedDoctors } from './components/Home/FeaturedDoctors';
import { Marketplace } from './components/Marketplace/Marketplace';
import { PatientDashboard } from './components/Dashboard/PatientDashboard';
import { DoctorDashboard } from './components/Dashboard/DoctorDashboard';
import { AdminDashboard } from './components/Dashboard/AdminDashboard';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Patient, Doctor, Admin } from './types';

const AppContent: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'marketplace' | 'dashboard'>('home');
  const { user, isAuthenticated } = useAuth();

  const handleAuthClick = () => {
    setIsAuthModalOpen(true);
  };

  const handleFindDoctors = () => {
    setCurrentView('marketplace');
  };

  const handleViewDashboard = () => {
    setCurrentView('dashboard');
  };

  const renderDashboard = () => {
    if (!user || !isAuthenticated) return null;
    
    switch (user.role) {
      case 'patient':
        return <PatientDashboard patient={user as Patient} />;
      case 'doctor':
        return <DoctorDashboard doctor={user as Doctor} />;
      case 'admin':
        return <AdminDashboard admin={user as Admin} />;
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (currentView === 'dashboard' && isAuthenticated) {
      return renderDashboard();
    }
    
    if (currentView === 'marketplace') {
      return <Marketplace />;
    }

    return (
      <>
        <Hero onFindDoctors={handleFindDoctors} />
        <Specializations />
        <FeaturedDoctors onViewAll={handleFindDoctors} />
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onAuthClick={handleAuthClick} />
      
      {/* Navigation Pills for authenticated users */}
      {isAuthenticated && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8 py-4">
              <button
                onClick={() => setCurrentView('home')}
                className={`font-medium ${
                  currentView === 'home' 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentView('marketplace')}
                className={`font-medium ${
                  currentView === 'marketplace' 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Find Doctors
              </button>
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`font-medium ${
                  currentView === 'dashboard' 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {user?.role === 'admin' ? 'Admin Dashboard' : 
                 user?.role === 'doctor' ? 'Doctor Dashboard' : 'Patient Dashboard'}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {renderContent()}
      </main>

      <Footer />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;