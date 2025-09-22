import { Component, Input } from '@angular/core';
import { Room } from '../../shared/models/room';
import { Router } from '@angular/router';
import { DataService } from '../../shared/services/data.service';

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [],
  templateUrl: './room-card.component.html',
  styleUrl: './room-card.component.scss'
})
export class RoomCardComponent {
  @Input() room!: Room;
  constructor(private router: Router, private dataService: DataService) { }
  selectRoom() {
    this.dataService.setPrice(this.room.price);
    this.dataService.setRoom(this.room);
    this.router.navigate(['layout', 'passport']);
  }
}
