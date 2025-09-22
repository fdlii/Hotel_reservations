export class Room{
    id: number;
    name: string;
    features: string[];
    price: number;
    imageURL: string;

    constructor(id: number, name: string, features: string[], price: number, image: string) {
        this.id = id;
        this.name = name;
        this.features = features;
        this.price = price;
        this.imageURL = image;
    }
}