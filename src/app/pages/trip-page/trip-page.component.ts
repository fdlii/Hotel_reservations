import { Component, OnInit } from '@angular/core';
import{ Trip } from '../../shared/models/trip'
import { DataService } from '../../shared/services/data.service';
import { TripService } from '../../shared/services/trip.service';
import { TripComponent } from '../../common-ui/trip/trip.component';
import { HotelService } from '../../shared/services/hotel.service';

@Component({
  selector: 'app-trip-page',
  standalone: true,
  imports: [TripComponent],
  templateUrl: './trip-page.component.html',
  styleUrl: './trip-page.component.scss'
})
export class TripPageComponent implements OnInit {
  trips?: Trip[];
  login!: string;
  constructor(private dataService: DataService, private tripService: TripService, private hotelService: HotelService) {
    };

    ngOnInit(){
      this.login = this.dataService.getLogin()!;
      this.tripService.getTrips(this.login).subscribe((user) => {
        this.trips = user?.trips;
      });
    }
  }
