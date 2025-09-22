import { Room } from "./room";

export class Hotel {
    id: number;
    name: string;
    price: number;
    rating: number;
    type: string;
    imageURL: string;
    rooms: Room[];

    constructor(id: number, name: string, price: number, rating: number, type: string, image: string, rooms: Room[]) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.rating = rating;
        this.type = type;
        this.imageURL = image;
        this.rooms = rooms;
    }
}