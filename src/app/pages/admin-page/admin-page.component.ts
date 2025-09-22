import { Component } from '@angular/core';
import { Room } from '../../shared/models/room';
import { FormsModule } from '@angular/forms';
import { HotelService } from '../../shared/services/hotel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.scss'
})
export class AdminPageComponent {
  hotelID!: number;
  roomID!: string;
  room!: Room;

  constructor(private hotelService: HotelService, private router: Router) {
    this.room = {
      id: 0,
      name: '',
      features: ['', '', ''],
      price: 0,
      imageURL: ''
  };
  }

  onSubmit() {
    this.hotelService.setRoom(this.hotelID, this.room).subscribe((response) => {
      alert("Комната успешно добавлена!");
    },
  (error) => {
    alert("Произошла ошибка при добавлении комнаты. Попробуйте снова.");
  });
  }

  onDelete() {
    console.log(this.hotelID);
    console.log(this.roomID);
    this.hotelService.deleteRoom(this.hotelID, this.roomID).subscribe((response) => {
      alert("Комната успешно удалена!");
    },
  (error) => {
    alert("Произошла ошибка при удалении комнаты. Попробуйте снова.");
  });
  }

  onLogout(){
    localStorage.removeItem('login');

    this.router.navigate(['']);
  }
}
