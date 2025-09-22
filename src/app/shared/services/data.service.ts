import { Injectable } from '@angular/core';
import { Hotel } from '../models/hotel';
import { Room } from '../models/room';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  hotel?: Hotel;
  room?: Room;
  price?: number;
  login!: string;
  loginID?: string;

  constructor() {
    // Извлечение данных из localStorage при инициализации сервиса
    this.login = localStorage.getItem('login')!;
    this.hotel = JSON.parse(localStorage.getItem('hotel')!);
    this.room = JSON.parse(localStorage.getItem('room')!);
    this.price = JSON.parse(localStorage.getItem('price')!);
  }

  sendHotel(hotel: Hotel) {
    this.hotel = hotel;
    localStorage.setItem('hotel', JSON.stringify(hotel));
  }

  getHotel() {
    return this.hotel;
  }

  setPrice(price: number) {
    this.price = price;
    localStorage.setItem('price', JSON.stringify(price));
  }

  getPrice() {
    return this.price;
  }

  setLogin(login: string) {
    this.login = login;
    localStorage.setItem('login', login);
  }

  getLogin() {
    return this.login;
  }

  setRoom(room: Room) {
    this.room = room;
    localStorage.setItem('room', JSON.stringify(room));
  }

  getRoom() {
    return this.room;
  }
}
