export class Trip{
    id?: number;
    hotelID: number;
    roomID: number;
    checkIn: string;
    checkOut: string;
    price: number;

    constructor(hotelID: number, roomID: number, checkIn: string, checkOut: string, price: number) {
        this.hotelID = hotelID;
        this.roomID = roomID;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.price = price;
    }
}