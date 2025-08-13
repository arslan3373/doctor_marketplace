import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Doctor, Patient, Admin } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Partial<User>, userType: 'doctor' | 'patient') => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (undefined === context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock users data
const mockUsers: (Doctor | Patient | Admin)[] = [
  {
    id: '1',
    email: 'admin@mediccare.com',
    name: 'System Admin',
    role: 'admin',
    permissions: ['manage_doctors', 'manage_patients', 'view_analytics'],
    createdAt: new Date('2024-01-01'),
  },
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
    id: '3',
    email: 'patient@email.com',
    name: 'Sarah Johnson',
    role: 'patient',
    age: 32,
    phone: '+1-555-0123',
    emergencyContact: '+1-555-0124',
    medicalHistory: 'No significant medical history',
    createdAt: new Date('2024-02-01'),
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = async (userData: Partial<User>, userType: 'doctor' | 'patient'): Promise<boolean> => {
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: userType,
      createdAt: new Date(),
      ...(userType === 'doctor' && { isApproved: false }),
    } as User;

    mockUsers.push(newUser as any);
    
    if (userType === 'patient') {
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
    }
    
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};