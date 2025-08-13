export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'doctor' | 'patient';
  avatar?: string;
  createdAt: Date;
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  experience: number;
  qualification: string;
  licenseNumber: string;
  consultationFee: number;
  bio: string;
  rating: number;
  reviewCount: number;
  isApproved: boolean;
  location: string;
  availability: string[];
}

export interface Patient extends User {
  role: 'patient';
  age?: number;
  phone?: string;
  emergencyContact?: string;
  medicalHistory?: string;
}

export interface Admin extends User {
  role: 'admin';
  permissions: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: Date;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}