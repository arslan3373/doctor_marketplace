import React from 'react';
import { Search, Shield, Clock, Users } from 'lucide-react';

interface HeroProps {
  onFindDoctors: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onFindDoctors }) => {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Your Health,
            <span className="text-blue-200"> Our Priority</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Connect with qualified doctors, book appointments instantly, and take control of your healthcare journey.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <button
              onClick={onFindDoctors}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
            >
              Find Doctors
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Learn More
            </button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Shield className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Verified Doctors</h3>
              <p className="text-blue-100">All doctors are verified and approved by our medical board</p>
            </div>
            
            <div className="text-center">
              <Clock className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Instant Booking</h3>
              <p className="text-blue-100">Book appointments in real-time with immediate confirmation</p>
            </div>
            
            <div className="text-center">
              <Users className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Trusted Community</h3>
              <p className="text-blue-100">Join thousands of patients who trust our platform</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};