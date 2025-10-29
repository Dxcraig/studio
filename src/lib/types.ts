export type Contact = {
  id: string;
  name: string;
  phone: string;
  relationship: 'Family' | 'Friend' | 'Guardian' | 'Other';
};

export type UserProfile = {
  name: string;
  dob: string;
  bloodType: string;
  medicalConditions: string;
  medications: string;
};

export type ActivityLogEntry = {
  id: number;
  timestamp: string;
  event: string;
  details: string;
  isFall: boolean;
};

export type GeolocationCoordinates = {
  latitude: number;
  longitude: number;
};
