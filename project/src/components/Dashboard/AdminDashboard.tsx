import React, { useState } from 'react';
import { Users, UserCheck, UserX, TrendingUp, Calendar, Shield, Settings } from 'lucide-react';
import { Admin, Doctor } from '../../types';

interface AdminDashboardProps {
  admin: Admin;
}

const pendingDoctors: Doctor[] = [
  {
    id: '6',
    email: 'dr.pending@email.com',
    name: 'Dr. Sarah Davis',
    role: 'doctor',
    specialization: 'Neurology',
    experience: 6,
    qualification: 'MD, Neurology',
    licenseNumber: 'MD24680',
    consultationFee: 180,
    bio: 'Neurologist specializing in brain disorders and cognitive health.',
    rating: 0,
    reviewCount: 0,
    isApproved: false,
    location: 'Boston, MA',
    availability: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
    createdAt: new Date('2024-12-01'),
  },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ admin }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [doctors, setDoctors] = useState(pendingDoctors);

  const approveDoctor = (doctorId: string) => {
    setDoctors(doctors.map(doc => 
      doc.id === doctorId ? { ...doc, isApproved: true } : doc
    ).filter(doc => !doc.isApproved));
  };

  const rejectDoctor = (doctorId: string) => {
    setDoctors(doctors.filter(doc => doc.id !== doctorId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {admin.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {admin.name}</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Doctors</p>
                <p className="text-2xl font-bold text-gray-900">25</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <UserCheck className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Patients</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Appointments Today</p>
                <p className="text-2xl font-bold text-gray-900">89</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-2xl font-bold text-gray-900">$45,230</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'pending', label: 'Pending Approvals', icon: UserCheck },
                { id: 'doctors', label: 'Manage Doctors', icon: Users },
                { id: 'patients', label: 'Manage Patients', icon: Users },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  {id === 'pending' && doctors.length > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {doctors.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <UserCheck className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">Doctor approved</p>
                        <p className="text-sm text-gray-600">Dr. John Smith - Cardiology</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Users className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">New patient registered</p>
                        <p className="text-sm text-gray-600">Sarah Johnson</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Approval Rate</span>
                      <span className="font-bold text-green-600">94%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Average Response Time</span>
                      <span className="font-bold text-blue-600">2.3 hours</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Platform Growth</span>
                      <span className="font-bold text-purple-600">+12% this month</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pending' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Pending Doctor Approvals</h3>
                
                {doctors.length === 0 ? (
                  <div className="text-center py-12">
                    <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No pending approvals.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {doctors.map(doctor => (
                      <div key={doctor.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                {doctor.name.charAt(0)}
                              </div>
                              <div>
                                <h4 className="text-xl font-semibold text-gray-900">{doctor.name}</h4>
                                <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Qualification:</span>
                                <span className="ml-2 font-medium">{doctor.qualification}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Experience:</span>
                                <span className="ml-2 font-medium">{doctor.experience} years</span>
                              </div>
                              <div>
                                <span className="text-gray-600">License:</span>
                                <span className="ml-2 font-medium">{doctor.licenseNumber}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Fee:</span>
                                <span className="ml-2 font-medium">${doctor.consultationFee}</span>
                              </div>
                              <div className="col-span-2">
                                <span className="text-gray-600">Location:</span>
                                <span className="ml-2 font-medium">{doctor.location}</span>
                              </div>
                            </div>
                            
                            <div className="mt-4">
                              <span className="text-gray-600 text-sm">Bio:</span>
                              <p className="mt-1 text-gray-800">{doctor.bio}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex space-x-3 mt-6">
                          <button
                            onClick={() => approveDoctor(doctor.id)}
                            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                          >
                            <UserCheck className="h-4 w-4" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => rejectDoctor(doctor.id)}
                            className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                          >
                            <UserX className="h-4 w-4" />
                            <span>Reject</span>
                          </button>
                          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};