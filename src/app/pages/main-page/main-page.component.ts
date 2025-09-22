import { Component } from '@angular/core';
import { HotelCardComponent } from "../../common-ui/hotel-card/hotel-card.component";
import { FilterComponent } from "../../common-ui/filter/filter.component";
import { Filter2Component } from "../../common-ui/filter2/filter2.component";
import { HotelService } from '../../shared/services/hotel.service';
import { Hotel } from '../../shared/models/hotel';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [HotelCardComponent, FilterComponent, Filter2Component],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss'
})
export class MainPageComponent {
  hotels: Hotel[] = [];
  filteredhotels: Hotel[] = [];
  constructor(private hotelService: HotelService) {}
  selectedType = 'Гостиница';
  selectedRating = 4;

  ngOnInit() {
    this.hotelService.getHotels().subscribe(hotels => {
      this.hotels = hotels;
      this.filteredhotels = this.hotels;
    });
  }

  onFilterChange(type: string) {
    this.selectedType = type;
    this.filteredhotels = this.hotels.filter(hotel => (hotel.type === type && hotel.rating >= this.selectedRating));
  }

  onFilterChange2(rating: string) {
    this.selectedRating = Number(rating);
    this.filteredhotels = this.hotels.filter(hotel => (hotel.type === this.selectedType && hotel.rating >= Number(rating)));
  }

  ResetFilters(){
    window.location.reload();
  }
}
