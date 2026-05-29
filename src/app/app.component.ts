import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TransportService } from './transport.service';
import { Vehicle } from './models/vehicle';

declare const L: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('mapContainer', { static: false }) mapContainer?: ElementRef<HTMLDivElement>;

  title = 'MonTransporteur.tn';
  pickup = 'Tunis, Centre Ville';
  date = '';
  delivery = '';
  mapVisible = true;
  vehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];
  selectedVehicle: Vehicle | null = null;
  zoneFilter = '';
  tonnageFilter = '';
  typeFilter = '';
  equipmentFilter: { [key: string]: boolean } = {
    hayon: false,
    frigo: false,
    attelage: false
  };
  matriculeFilter = '';
  priceRange = 8;
  map: any = null;
  markers: any[] = [];
  filterSummary = 'Chargement des offres...';

  constructor(private transportService: TransportService) {}

  ngOnInit(): void {
    this.vehicles = this.transportService.getOffers();
    this.applyFilters();
  }

  ngAfterViewInit(): void {
    if (this.mapVisible) {
      this.initMap();
    }
  }

  get priceLabel(): string {
    return this.priceRange >= 8 ? '0 - 8+' : `0 - ${this.priceRange}`;
  }

  applyFilters(): void {
    const criteria = {
      zone: this.zoneFilter,
      tonnage: this.tonnageFilter,
      type: this.typeFilter,
      equipment: Object.keys(this.equipmentFilter).filter(key => this.equipmentFilter[key]),
      matricule: this.matriculeFilter,
      maxPrice: this.priceRange,
      pickup: this.pickup,
      date: this.date
    };

    this.filteredVehicles = this.transportService.filterOffers(criteria);
    this.filterSummary = this.filteredVehicles.length
      ? `${this.filteredVehicles.length} offres disponibles`
      : 'Aucune offre trouvée';

    if (this.mapVisible) {
      setTimeout(() => this.updateMarkers(), 100);
    }
  }

  toggleMap(): void {
    this.mapVisible = !this.mapVisible;
    if (this.mapVisible) {
      setTimeout(() => this.initMap(), 200);
    }
  }

  resetFilters(): void {
    this.zoneFilter = '';
    this.tonnageFilter = '';
    this.typeFilter = '';
    this.equipmentFilter = { hayon: false, frigo: false, attelage: false };
    this.matriculeFilter = '';
    this.priceRange = 8;
    this.applyFilters();
  }

  onQuickFilter(filter: string, event: Event): void {
    event.preventDefault();
    if (filter === 'zone') {
      this.zoneFilter = 'Tunis';
    }
    if (filter === 'tonnage') {
      this.tonnageFilter = '3-6';
    }
    if (filter === 'dispo') {
      this.zoneFilter = 'Sfax';
    }
    this.applyFilters();
  }

  useGeolocation(): void {
    this.pickup = 'Position actuelle';
    this.applyFilters();
  }

  selectVehicle(vehicle: Vehicle): void {
    this.selectedVehicle = vehicle;
    if (this.map && vehicle.position) {
      this.map.setView([vehicle.position.lat, vehicle.position.lng], 10);
    }
  }

  closeModal(): void {
    this.selectedVehicle = null;
  }

  private initMap(): void {
    if (!this.mapContainer) {
      return;
    }

    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    this.map = L.map(this.mapContainer.nativeElement, { scrollWheelZoom: false }).setView([34.78, 9.8], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.updateMarkers();
  }

  private updateMarkers(): void {
    if (!this.map) {
      return;
    }

    this.markers.forEach(marker => this.map.removeLayer(marker));
    this.markers = [];

    this.filteredVehicles.forEach(vehicle => {
      if (!vehicle.position) {
        return;
      }
      const marker = L.marker([vehicle.position.lat, vehicle.position.lng])
        .addTo(this.map)
        .bindPopup(`<strong>${vehicle.title}</strong><br>${vehicle.zone} • ${vehicle.tonnage}`);
      this.markers.push(marker);
    });
  }
}
