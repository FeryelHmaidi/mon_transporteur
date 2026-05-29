export interface Vehicle {
  id: number;
  title: string;
  zone: string;
  tonnage: string;
  type: string;
  pricePerKm: number;
  matricule: string;
  equipment: string[];
  imageIcon: string;
  departure: string;
  arrival: string;
  availability: string;
  position: { lat: number; lng: number };
  description: string;
}
