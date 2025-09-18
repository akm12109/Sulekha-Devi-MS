
import type { Application } from './types';

// This is a mock database for pending applications.
// In a real application, this data would be stored in a database like Firestore.
export const applications: Application[] = [
  {
    id: 'APP001',
    name: 'Samuel Jackson',
    email: 'samuel@example.com',
    role: 'driver',
    status: 'pending',
    appliedDate: '2024-07-20T10:00:00Z',
  },
  {
    id: 'APP002',
    name: 'Brenda Song',
    email: 'brenda@example.com',
    role: 'teacher',
    status: 'pending',
    appliedDate: '2024-07-21T11:30:00Z',
  },
  {
    id: 'APP003',
    name: 'Mike Tyson',
    email: 'mike@example.com',
    role: 'parent',
    status: 'pending',
    appliedDate: '2024-07-22T09:00:00Z',
  },
];
