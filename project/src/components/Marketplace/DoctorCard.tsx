import React from 'react';
import { Star, MapPin, Clock, DollarSign } from 'lucide-react';
import { Doctor } from '../../types';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment: (doctorId: string) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onBookAppointment }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
          {doctor.name.charAt(0)}
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
          <p className="text-blue-600 font-medium">{doctor.specialization}</p>
          <p className="text-gray-600 text-sm">{doctor.qualification}</p>
          
          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-400 mr-1" />
              <span>{doctor.rating}</span>
              <span className="ml-1">({doctor.reviewCount} reviews)</span>
            </div>
            
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{doctor.location}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>{doctor.experience} years exp.</span>
            </div>
            
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-1" />
              <span>${doctor.consultationFee}</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm mt-3 line-clamp-2">{doctor.bio}</p>

          <div className="mt-4 flex space-x-2">
            <button
              onClick={() => onBookAppointment(doctor.id)}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Book Appointment
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              View Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};