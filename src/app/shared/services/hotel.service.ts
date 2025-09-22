import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Room } from '../models/room';
import { switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private apiUrl = 'http://localhost:3000/hotels';
  constructor(private http: HttpClient) {}

  setRoom(hotelId: number, room: Room): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${hotelId}`).pipe(
      map(hotel => {
        // Добавляем новую комнату в массив rooms
        hotel.rooms.push(room);
        return hotel;
      }),
      switchMap(updatedHotel => this.http.put(`${this.apiUrl}/${hotelId}`, updatedHotel))
    );
  }

  deleteRoom(hotelId: number, roomId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${hotelId}`).pipe(
      map(hotel => {
        // Удаляем комнату из массива rooms
        hotel.rooms = hotel.rooms.filter((room: any) => room.id !== roomId);
        console.log(hotel.rooms);
        return hotel;
      }),
      switchMap(updatedHotel => this.http.put(`${this.apiUrl}/${hotelId}`, updatedHotel))
    );
  }

  getHotels(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getHotel(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getRooms(hotelId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${hotelId}`).pipe(
      map((hotel: any) => hotel.rooms || [])
    );
  }
}
