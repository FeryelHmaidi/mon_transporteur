import { Injectable } from '@angular/core';
import { Vehicle } from './models/vehicle';

export interface FilterCriteria {
  zone: string;
  tonnage: string;
  type: string;
  equipment: string[];
  matricule: string;
  maxPrice: number;
  pickup: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransportService {
  private readonly offers: Vehicle[] = [
    {
      id: 1,
      title: 'Plateau Express',
      zone: 'Tunis',
      tonnage: '3-6',
      type: 'plateau',
      pricePerKm: 6.5,
      matricule: '123 TU 2024',
      equipment: ['hayon'],
      imageIcon: '🚛',
      departure: 'Tunis Centre',
      arrival: 'Sousse',
      availability: 'Immédiaire',
      position: { lat: 36.8065, lng: 10.1815 },
      description: 'Plateau 4x2, hayon, idéal pour machines et meubles volumineux.'
    },
    {
      id: 2,
      title: 'Fourgon frigorifique',
      zone: 'Sfax',
      tonnage: '1-3',
      type: 'frigo',
      pricePerKm: 5.2,
      matricule: '785 SF 2026',
      equipment: ['frigo'],
      imageIcon: '🚚',
      departure: 'Sfax Nord',
      arrival: 'Tunis',
      availability: 'Disponible',
      position: { lat: 34.7406, lng: 10.7603 },
      description: 'Fourgon avec température contrôlée, adapté aux produits frais.'
    },
    {
      id: 3,
      title: 'Benne polyfonction',
      zone: 'Sousse',
      tonnage: '6',
      type: 'benne',
      pricePerKm: 7.8,
      matricule: '432 SO 2025',
      equipment: ['attelage'],
      imageIcon: '🚚',
      departure: 'Sousse Plage',
      arrival: 'Monastir',
      availability: 'Immédiate',
      position: { lat: 35.8256, lng: 10.63699 },
      description: 'Benne haute capacité avec attelage, bonne tenue sur tous les trajets.'
    },
    {
      id: 4,
      title: 'Remorque tout-terrain',
      zone: 'Kairouan',
      tonnage: '6',
      type: 'remorque',
      pricePerKm: 8.3,
      matricule: '191 KA 2024',
      equipment: ['attelage'],
      imageIcon: '🚛',
      departure: 'Kairouan Sud',
      arrival: 'Tataouine',
      availability: 'Disponible',
      position: { lat: 35.6781, lng: 10.0982 },
      description: 'Remorque robuste pour transports lourds et longs trajets.'
    },
    {
      id: 5,
      title: 'Fourgon léger',
      zone: 'Tunis',
      tonnage: '1',
      type: 'fourgon',
      pricePerKm: 4.8,
      matricule: '908 TN 2024',
      equipment: ['hayon', 'attelage'],
      imageIcon: '🚐',
      departure: 'Tunis Nord',
      arrival: 'Bizerte',
      availability: 'Disponible',
      position: { lat: 37.2744, lng: 9.8739 },
      description: 'Fourgon pratique pour petits volumes, avec hayon et attelage.'
    }
  ];

  getOffers(): Vehicle[] {
    return [...this.offers];
  }

  filterOffers(criteria: FilterCriteria): Vehicle[] {
    return this.offers.filter(offer => {
      if (criteria.zone && offer.zone !== criteria.zone) {
        return false;
      }

      if (criteria.tonnage) {
        const offerWeight = this.parseWeight(offer.tonnage);
        if (criteria.tonnage.includes('-')) {
          const [min, max] = criteria.tonnage.split('-').map(value => parseFloat(value));
          if (isNaN(offerWeight) || offerWeight < min || offerWeight > max) {
            return false;
          }
        } else if (criteria.tonnage === '6') {
          if (isNaN(offerWeight) || offerWeight < 6) {
            return false;
          }
        } else {
          const threshold = parseFloat(criteria.tonnage);
          if (isNaN(offerWeight) || offerWeight > threshold) {
            return false;
          }
        }
      }

      if (criteria.type && offer.type !== criteria.type) {
        return false;
      }

      if (criteria.equipment.length && !criteria.equipment.every(item => offer.equipment.includes(item))) {
        return false;
      }

      if (criteria.matricule && !offer.matricule.toLowerCase().includes(criteria.matricule.toLowerCase())) {
        return false;
      }

      if (criteria.maxPrice < 8 && offer.pricePerKm > criteria.maxPrice) {
        return false;
      }

      return true;
    });
  }

  private parseWeight(tonnage: string): number {
    if (tonnage.includes('-')) {
      return parseFloat(tonnage.split('-')[0]);
    }
    return parseFloat(tonnage);
  }
}
