import { Component, Input } from '@angular/core';
import { Hotel } from '../../shared/models/hotel';
import { Router } from '@angular/router';
import { DataService } from '../../shared/services/data.service';

@Component({
  selector: 'app-hotel-card',
  standalone: true,
  imports: [],
  templateUrl: './hotel-card.component.html',
  styleUrl: './hotel-card.component.scss'
})
export class HotelCardComponent {
  @Input() hotel!: Hotel;

  constructor(private router: Router, private dataService: DataService) {}

  selectHotel() {
    this.dataService.sendHotel(this.hotel);
    this.router.navigate(['layout', 'data']);
  }
}
