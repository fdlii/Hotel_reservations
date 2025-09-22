import { Component } from '@angular/core';
import { RoomCardComponent } from "../../common-ui/room-card/room-card.component";
import { Room } from "../../shared/models/room"; 
import { HotelService } from "../../shared/services/hotel.service";
import { DataService } from '../../shared/services/data.service';

@Component({
  selector: 'app-data-page',
  standalone: true,
  imports: [RoomCardComponent],
  templateUrl: './data-page.component.html',
  styleUrl: './data-page.component.scss'
})
export class DataPageComponent {
  rooms: Room[] = [];

  constructor(private hotelService: HotelService, private dataService: DataService) {}

  ngOnInit() {
    this.hotelService.getRooms(this.dataService.getHotel()!.id).subscribe(rooms => {
      this.rooms = rooms;
    })
  }
}