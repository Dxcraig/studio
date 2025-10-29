import type { Contact, UserProfile } from '@/lib/types';

export const initialProfile: UserProfile = {
  name: 'Alex Doe',
  dob: '1955-07-20',
  bloodType: 'O+',
  medicalConditions: 'Hypertension, Type 2 Diabetes',
  medications: 'Lisinopril (10mg), Metformin (500mg)',
};

export const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Jane Doe',
    phone: '555-123-4567',
    relationship: 'Family',
  },
  {
    id: '2',
    name: 'Dr. Smith',
    phone: '555-987-6543',
    relationship: 'Guardian',
  },
  {
    id: '3',
    name: 'Mike Friend',
    phone: '555-555-1212',
    relationship: 'Friend',
  },
];
