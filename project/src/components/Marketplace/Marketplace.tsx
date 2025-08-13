import React, { useState } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import { DoctorCard } from './DoctorCard';
import { Doctor } from '../../types';

const mockDoctors: Doctor[] = [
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
    bio: 'Experienced cardiologist with over 10 years of practice specializing in heart disease prevention and treatment.',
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
    bio: 'Board-certified dermatologist specializing in skin cancer detection and cosmetic dermatology.',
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
    bio: 'Pediatrician with extensive experience in child healthcare and development.',
    rating: 4.7,
    reviewCount: 156,
    isApproved: true,
    location: 'Chicago, IL',
    availability: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    createdAt: new Date('2024-01-25'),
  },
];

export const Marketplace: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const specializations = ['All', 'Cardiology', 'Dermatology', 'Pediatrics', 'Neurology', 'Orthopedics'];

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = !selectedSpecialization || 
                                 selectedSpecialization === 'All' || 
                                 doctor.specialization === selectedSpecialization;
    
    return matchesSearch && matchesSpecialization && doctor.isApproved;
  });

  const handleBookAppointment = (doctorId: string) => {
    alert(`Booking appointment with doctor ${doctorId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Find Your Perfect Doctor</h1>
            <p className="text-xl text-blue-100 mb-8">Connect with qualified healthcare professionals</p>
            
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search by doctor name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
            
            {showFilters && (
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {specializations.map(spec => (
                  <option key={spec} value={spec === 'All' ? '' : spec}>{spec}</option>
                ))}
              </select>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-gray-600">View:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Available Doctors</h2>
            <span className="text-gray-600">{filteredDoctors.length} doctors found</span>
          </div>

          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredDoctors.map(doctor => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onBookAppointment={handleBookAppointment}
              />
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No doctors found matching your criteria.</p>
              <p className="text-gray-400 mt-2">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};