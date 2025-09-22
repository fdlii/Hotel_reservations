import { Component, Input, OnInit } from '@angular/core';
import { Trip } from '../../shared/models/trip';
import { HotelService } from '../../shared/services/hotel.service';
import { TripService } from '../../shared/services/trip.service';
import { DataService } from '../../shared/services/data.service';

@Component({
  selector: 'app-trip',
  standalone: true,
  imports: [],
  templateUrl: './trip.component.html',
  styleUrls: ['./trip.component.scss']
})
export class TripComponent implements OnInit {
  @Input() trip!: Trip;
  @Input() hotelName!: string;

  login!: string;

  constructor(
    private hotelService: HotelService,
    private tripService: TripService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.login = this.dataService.getLogin()!;
    this.hotelService.getHotel(this.trip.hotelID).subscribe(hotel => this.hotelName = hotel.name);
  }

  onDelete(): void {
    this.tripService.getTrips(this.login).subscribe(
      (user) => {
        if (user) {
          const updatedTrips = user.trips.filter((t: Trip) => (t.checkIn !== this.trip.checkIn || t.checkOut !== this.trip.checkOut || 
            t.price !== this.trip.price || t.hotelID !== this.trip.hotelID || t.roomID !== this.trip.roomID) // Filter out the deleted trip
          );
          this.tripService.setTrips({ ...user, trips: updatedTrips }, user.id).subscribe(
            (response) => {
              console.log('Trip deleted successfully:', response);
              alert('Поездка успешно удалена!');
              window.location.reload();
            },
            (error) => {
              console.error('Error deleting trip:', error);
              alert('Произошла ошибка при удалении поездки. Попробуйте снова.');
            }
          );
        } else {
          console.error('User not found');
          alert('Ошибка: Пользователь не найден.');
        }
      },
      (error) => {
        console.error('Error getting trips:', error);
        alert('Произошла ошибка при получении поездок. Попробуйте снова.');
      }
    );
  }
}

