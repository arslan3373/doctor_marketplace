import React from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Doctor } from '../../types';

const featuredDoctors: Doctor[] = [
  {
    id: '2',
    email: 'dr.smith@email.com',
    name: 'Dr. John Smith',
    role: 'doctor',
    specialization: 'Cardiology',
    experience: 10,
    qualification: 'MD, FACC',
    licenseNumber: 'MD12345',
    consultationFee: 150,
    bio: 'Experienced cardiologist with over 10 years of practice.',
    rating: 4.8,
    reviewCount: 124,
    isApproved: true,
    location: 'New York, NY',
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '4',
    email: 'dr.johnson@email.com',
    name: 'Dr. Emily Johnson',
    role: 'doctor',
    specialization: 'Dermatology',
    experience: 8,
    qualification: 'MD, Dermatology',
    licenseNumber: 'MD67890',
    consultationFee: 120,
    bio: 'Board-certified dermatologist specializing in skin health.',
    rating: 4.9,
    reviewCount: 89,
    isApproved: true,
    location: 'Los Angeles, CA',
    availability: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '5',
    email: 'dr.wilson@email.com',
    name: 'Dr. Michael Wilson',
    role: 'doctor',
    specialization: 'Pediatrics',
    experience: 12,
    qualification: 'MD, Pediatrics',
    licenseNumber: 'MD13579',
    consultationFee: 100,
    bio: 'Pediatrician with extensive experience in child healthcare.',
    rating: 4.7,
    reviewCount: 156,
    isApproved: true,
    location: 'Chicago, IL',
    availability: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    createdAt: new Date('2024-01-25'),
  },
];

interface FeaturedDoctorsProps {
  onViewAll: () => void;
}

export const FeaturedDoctors: React.FC<FeaturedDoctorsProps> = ({ onViewAll }) => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Doctors</h2>
            <p className="text-xl text-gray-600">Top-rated healthcare professionals</p>
          </div>
          <button
            onClick={onViewAll}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDoctors.map(doctor => (
            <div key={doctor.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {doctor.name.charAt(0)}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                <p className="text-gray-600 text-sm">{doctor.qualification}</p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="font-medium">{doctor.rating}</span>
                  <span className="text-gray-500 text-sm">({doctor.reviewCount} reviews)</span>
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4" />
                  <span>{doctor.location}</span>
                </div>
                
                <div className="text-center">
                  <span className="text-lg font-bold text-blue-600">${doctor.consultationFee}</span>
                  <span className="text-gray-500 text-sm ml-1">/ consultation</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};