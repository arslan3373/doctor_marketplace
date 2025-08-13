import React from 'react';
import { Heart, Brain, Baby, Eye, Bone, Stethoscope } from 'lucide-react';

const specializations = [
  { name: 'Cardiology', icon: Heart, count: 15, color: 'text-red-500 bg-red-100' },
  { name: 'Neurology', icon: Brain, count: 8, color: 'text-purple-500 bg-purple-100' },
  { name: 'Pediatrics', icon: Baby, count: 12, color: 'text-pink-500 bg-pink-100' },
  { name: 'Ophthalmology', icon: Eye, count: 6, color: 'text-blue-500 bg-blue-100' },
  { name: 'Orthopedics', icon: Bone, count: 10, color: 'text-orange-500 bg-orange-100' },
  { name: 'General Medicine', icon: Stethoscope, count: 20, color: 'text-green-500 bg-green-100' },
];

export const Specializations: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Specialization</h2>
          <p className="text-xl text-gray-600">Find the right specialist for your needs</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {specializations.map((spec) => {
            const IconComponent = spec.icon;
            return (
              <div
                key={spec.name}
                className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className={`w-16 h-16 rounded-full ${spec.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{spec.name}</h3>
                <p className="text-sm text-gray-600">{spec.count} doctors</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};